import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

// Fetch all orders for administration
export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: true,
        shippingDetails: true,
        refundRequest: true,
        returnRequest: true
      },
      orderBy: { createdAt: 'desc' }
    });

    // Format for frontend compatibility
    const formattedOrders = orders.map(order => ({
      ...order,
      _id: order.id,
    }));

    return NextResponse.json({ success: true, orders: formattedOrders });
  } catch (error) {
    console.error('Fetch all orders error:', error);
    return NextResponse.json({ message: error instanceof Error ? error.message : 'Internal Server Error' }, { status: 500 });
  }
}

// Update order status/payment status
export async function PUT(request: Request) {
  try {
    const { orderId, orderStatus, paymentStatus, carrier, trackingNumber, expectedDeliveryDate } = await request.json();

    if (!orderId) {
      return NextResponse.json({ message: 'Missing orderId' }, { status: 400 });
    }

    const updateFields: Record<string, unknown> = {};
    if (orderStatus) updateFields.orderStatus = orderStatus;
    if (paymentStatus) updateFields.paymentStatus = paymentStatus;

    // Handle updates to order and potentially shipping info
    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: updateFields,
      include: {
        items: true
      }
    });

    if (carrier || trackingNumber || expectedDeliveryDate) {
      // Upsert shipping details
      await prisma.shippingDetails.upsert({
        where: { orderId },
        update: {
          carrier: carrier || 'Default Carrier',
          trackingNumber: trackingNumber || '',
          expectedDeliveryDate: expectedDeliveryDate ? new Date(expectedDeliveryDate) : null
        },
        create: {
          orderId,
          carrier: carrier || 'Default Carrier',
          trackingNumber: trackingNumber || '',
          expectedDeliveryDate: expectedDeliveryDate ? new Date(expectedDeliveryDate) : null
        }
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Order updated successfully',
      order: {
        ...updatedOrder,
        _id: updatedOrder.id
      },
    });

  } catch (error) {
    console.error('Update order error:', error);
    return NextResponse.json({ message: error instanceof Error ? error.message : 'Internal Server Error' }, { status: 500 });
  }
}
