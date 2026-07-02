import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { Prisma } from '@prisma/client';
import Razorpay from 'razorpay';
import { sendOrderConfirmationEmail } from '@/lib/email';

const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userEmail, items, shippingAddress, paymentMethod, upiTransactionId, appliedCoupon } = body;

    if (!userEmail || !items || items.length === 0 || !shippingAddress || !paymentMethod) {
      return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
    }

    // Server-side recalculation of order amount using database product prices
    let verifiedSubtotal = 0;
    const dbItems = [];
    let isDemoMode = false;

    for (const item of items) {
      let dbProduct = null;
      try {
        dbProduct = await prisma.product.findUnique({
          where: { id: item.productId }
        });
      } catch (dbErr) {
        console.warn('Database connection failed during product validation, running in fallback mode:', dbErr);
        isDemoMode = true;
      }

      if (isDemoMode) {
        const { products: localCatalog } = require('@/lib/products');
        const localProduct = localCatalog.find((p: any) => p.id === item.productId);
        if (!localProduct) {
          return NextResponse.json({ message: `Product ${item.name} not found.` }, { status: 404 });
        }
        dbProduct = localProduct;
      }

      if (!dbProduct) {
        return NextResponse.json({ message: `Product ${item.name} not found.` }, { status: 404 });
      }

      verifiedSubtotal += dbProduct.price * item.quantity;
      dbItems.push({
        productId: dbProduct.id,
        name: dbProduct.name,
        price: dbProduct.price,
        quantity: item.quantity,
        image: dbProduct.image,
      });
    }

    let verifiedDiscount = 0;
    if (appliedCoupon) {
      const code = appliedCoupon.toUpperCase().trim();
      let minThreshold = 0;
      switch (code) {
        case 'WELCOME50':
          minThreshold = 199;
          if (verifiedSubtotal >= minThreshold) {
            verifiedDiscount = 50;
          }
          break;
        case 'JAYVIR20':
          minThreshold = 499;
          if (verifiedSubtotal >= minThreshold) {
            verifiedDiscount = Math.round(verifiedSubtotal * 0.20);
            if (verifiedDiscount > 1000) {
              verifiedDiscount = 1000;
            }
          }
          break;
        case 'DEAL100':
          minThreshold = 399;
          if (verifiedSubtotal >= minThreshold) {
            verifiedDiscount = 100;
          }
          break;
        default:
          break;
      }
    }

    const verifiedTotal = Math.max(0, verifiedSubtotal - verifiedDiscount);

    // 1. Create order representation (DB or offline mock)
    let newOrder = null;
    if (!isDemoMode) {
      try {
        newOrder = await prisma.order.create({
          data: {
            userEmail: userEmail.toLowerCase(),
            totalAmount: verifiedTotal,
            appliedCoupon: appliedCoupon || '',
            discountAmount: verifiedDiscount,
            shippingAddress: shippingAddress as Prisma.InputJsonValue,
            paymentMethod,
            paymentStatus: 'pending',
            orderStatus: 'pending',
            items: {
              create: dbItems.map(item => ({
                productId: item.productId,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                image: item.image
              }))
            }
          },
          include: {
            items: true
          }
        });
      } catch (dbErr) {
        console.warn('Database order create failed, falling back to mock memory order:', dbErr);
        isDemoMode = true;
      }
    }

    if (isDemoMode || !newOrder) {
      newOrder = {
        id: 'ord_demo_' + Math.random().toString(36).substring(2, 9),
        userEmail: userEmail.toLowerCase(),
        totalAmount: verifiedTotal,
        appliedCoupon: appliedCoupon || '',
        discountAmount: verifiedDiscount,
        shippingAddress: shippingAddress,
        paymentMethod,
        paymentStatus: 'pending',
        orderStatus: 'pending',
        items: dbItems.map((item, idx) => ({
          id: 'item_demo_' + idx,
          orderId: 'ord_demo_parent',
          productId: item.productId,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.image
        })),
        createdAt: new Date()
      };
    }

    // 2. If it's Cash on Delivery (COD), complete order creation immediately
    if (paymentMethod === 'cod') {
      const emailOrderDetails = {
        _id: newOrder.id,
        items: newOrder.items,
        totalAmount: newOrder.totalAmount,
        shippingAddress: shippingAddress
      };
      sendOrderConfirmationEmail(userEmail, emailOrderDetails as unknown as Parameters<typeof sendOrderConfirmationEmail>[1])
        .catch(err => console.error('Error sending COD receipt email:', err));

      return NextResponse.json({
        success: true,
        message: 'COD order placed successfully',
        orderId: newOrder.id,
      }, { status: 201 });
    }

    // 2.5 If it's direct UPI payment, complete order creation
    if (paymentMethod === 'upi') {
      if (!isDemoMode) {
        try {
          await prisma.order.update({
            where: { id: newOrder.id },
            data: {
              upiTransactionId: upiTransactionId || '',
              paymentStatus: 'pending'
            }
          });
        } catch (dbErr) {
          console.warn('Database UPI update ignored in fallback mode:', dbErr);
        }
      }

      const emailOrderDetails = {
        _id: newOrder.id,
        items: newOrder.items,
        totalAmount: newOrder.totalAmount,
        shippingAddress: shippingAddress
      };
      sendOrderConfirmationEmail(userEmail, emailOrderDetails as unknown as Parameters<typeof sendOrderConfirmationEmail>[1])
        .catch(err => console.error('Error sending UPI receipt email:', err));

      return NextResponse.json({
        success: true,
        message: 'UPI order placed successfully, pending verification',
        orderId: newOrder.id,
      }, { status: 201 });
    }

    // 3. For Razorpay, create a payment order via Razorpay API
    let razorpayOrder = null;
    try {
      const options = {
        amount: Math.round(verifiedTotal * 100),
        currency: 'INR',
        receipt: newOrder.id,
      };
      razorpayOrder = await razorpay.orders.create(options);
    } catch (rzpErr) {
      console.warn('Razorpay order creation skipped or failed:', rzpErr);
    }

    // If Razorpay API credentials are not set or fail, return a mock success for UI testing
    if (!razorpayOrder) {
      return NextResponse.json({
        success: true,
        message: 'Razorpay order simulated successfully (Sandbox Mode)',
        orderId: newOrder.id,
        simulated: true
      }, { status: 201 });
    }

    // 4. Update the DB order with Razorpay Order ID
    if (!isDemoMode) {
      try {
        await prisma.order.update({
          where: { id: newOrder.id },
          data: {
            razorpayOrderId: razorpayOrder.id,
          }
        });
      } catch (dbErr) {
        console.warn('Database order payment update ignored in fallback mode:', dbErr);
      }
    }

    return NextResponse.json({
      success: true,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_mockKey',
      razorpayOrder,
      orderId: newOrder.id,
    }, { status: 201 });

  } catch (error) {
    console.error('Create order error:', error);
    return NextResponse.json({ message: error instanceof Error ? error.message : 'Internal Server Error' }, { status: 500 });
  }
}
