import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json({ message: 'Missing email parameter' }, { status: 400 });
    }

    const orders = await prisma.order.findMany({
      where: { userEmail: email.toLowerCase() },
      include: {
        items: true,
        shippingDetails: true,
        refundRequest: true,
        returnRequest: true
      },
      orderBy: { createdAt: 'desc' }
    });
    
    // Rename standard property mapping for frontend compatibility
    const formattedOrders = orders.map(order => ({
      ...order,
      _id: order.id, // For backward compatibility with the frontend that looks for ._id
    }));

    return NextResponse.json({
      success: true,
      orders: formattedOrders,
    });

  } catch (error) {
    console.warn('Fetch orders database error, returning empty list fallback:', error);
    return NextResponse.json({
      success: true,
      orders: [],
    });
  }
}
