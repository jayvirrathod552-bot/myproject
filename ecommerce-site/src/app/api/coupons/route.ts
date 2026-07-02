import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    const coupons = await prisma.coupon.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json({ success: true, coupons });
  } catch (error) {
    console.error('Fetch coupons error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { id, discountType, value, minAmount, expiresAt, isActive, maxUses } = await req.json();

    if (!id || !discountType || value === undefined) {
      return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
    }

    const newCoupon = await prisma.coupon.create({
      data: {
        id: id.toUpperCase().trim(),
        discountType,
        value: parseFloat(value),
        minAmount: minAmount ? parseFloat(minAmount) : 0,
        expiresAt: expiresAt ? new Date(expiresAt) : null,
        isActive: isActive ?? true,
        maxUses: maxUses ? parseInt(maxUses) : null
      }
    });

    return NextResponse.json({ success: true, coupon: newCoupon });
  } catch (error) {
    console.error('Create coupon error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get('code');

    if (!code) {
      return NextResponse.json({ message: 'Missing code' }, { status: 400 });
    }

    await prisma.coupon.delete({
      where: { id: code.toUpperCase() }
    });

    return NextResponse.json({ success: true, message: 'Coupon deleted successfully' });
  } catch (error) {
    console.error('Delete coupon error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
