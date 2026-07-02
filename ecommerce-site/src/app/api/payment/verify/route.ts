import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import crypto from 'crypto';
import { sendOrderConfirmationEmail } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const { razorpayPaymentId, razorpayOrderId, razorpaySignature, orderId } = await request.json();

    if (!razorpayPaymentId || !razorpayOrderId || !razorpaySignature || !orderId) {
      return NextResponse.json({ message: 'Missing verification fields' }, { status: 400 });
    }

    // 1. Verify Razorpay Signature
    const secret = process.env.RAZORPAY_KEY_SECRET || '';
    const body = razorpayOrderId + '|' + razorpayPaymentId;
    
    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(body.toString())
      .digest('hex');

    const isAuthentic = expectedSignature === razorpaySignature;

    if (!isAuthentic) {
      // If verification fails, mark the order as failed
      await prisma.order.update({
        where: { id: orderId },
        data: { paymentStatus: 'failed' }
      });
      return NextResponse.json({ success: false, message: 'Invalid payment signature verification' }, { status: 400 });
    }

    // 2. If authentic, update order status to completed in DB
    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: {
        paymentStatus: 'completed',
        orderStatus: 'processing', // Order starts processing once paid
        razorpayOrderId,
        razorpayPaymentId,
        razorpaySignature,
      },
      include: {
        items: true
      }
    });

    if (!updatedOrder) {
      return NextResponse.json({ message: 'Order not found in database' }, { status: 404 });
    }

    // Send order receipt email asynchronously
    const emailOrderDetails = {
      _id: updatedOrder.id,
      items: updatedOrder.items,
      totalAmount: updatedOrder.totalAmount,
      shippingAddress: updatedOrder.shippingAddress
    };
    sendOrderConfirmationEmail(updatedOrder.userEmail, emailOrderDetails as unknown as Parameters<typeof sendOrderConfirmationEmail>[1]).catch(err => console.error('Error sending paid receipt email:', err));

    return NextResponse.json({
      success: true,
      message: 'Payment verified and order confirmed successfully',
      order: {
        ...updatedOrder,
        _id: updatedOrder.id
      },
    }, { status: 200 });

  } catch (error) {
    console.error('Payment verification error:', error);
    return NextResponse.json({ message: error instanceof Error ? error.message : 'Internal Server Error' }, { status: 500 });
  }
}
