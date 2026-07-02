import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { couponCode, cartTotal } = body;

    if (!couponCode) {
      return NextResponse.json({ valid: false, message: 'Please enter a coupon code.' }, { status: 400 });
    }

    if (typeof cartTotal !== 'number' || cartTotal <= 0) {
      return NextResponse.json({ valid: false, message: 'Invalid cart total.' }, { status: 400 });
    }

    const code = couponCode.toUpperCase().trim();

    let coupon = null;
    let isDemoMode = false;

    try {
      coupon = await prisma.coupon.findUnique({
        where: { id: code }
      });
    } catch (dbErr) {
      console.warn('Database query failed during coupon validation, running in fallback mode:', dbErr);
      isDemoMode = true;
    }

    if (isDemoMode) {
      let discountAmount = 0;
      let valid = false;
      let message = '';
      let minThreshold = 0;

      if (code === 'WELCOME50') {
        minThreshold = 199;
        if (cartTotal >= minThreshold) {
          discountAmount = 50;
          valid = true;
          message = 'Flat ₹50 welcome discount applied!';
        } else {
          message = `WELCOME50 requires a minimum purchase of ₹${minThreshold}.`;
        }
      } else if (code === 'JAYVIR20') {
        minThreshold = 499;
        if (cartTotal >= minThreshold) {
          discountAmount = Math.round(cartTotal * 0.20);
          if (discountAmount > 1000) discountAmount = 1000;
          valid = true;
          message = '20% discount applied successfully!';
        } else {
          message = `JAYVIR20 requires a minimum purchase of ₹${minThreshold}.`;
        }
      } else if (code === 'DEAL100') {
        minThreshold = 399;
        if (cartTotal >= minThreshold) {
          discountAmount = 100;
          valid = true;
          message = 'Flat ₹100 discount applied!';
        } else {
          message = `DEAL100 requires a minimum purchase of ₹${minThreshold}.`;
        }
      } else {
        message = 'Invalid coupon code. Try WELCOME50, JAYVIR20, or DEAL100.';
      }

      return NextResponse.json({
        valid,
        couponCode: code,
        discountAmount,
        newTotal: Math.max(0, cartTotal - discountAmount),
        message
      });
    }

    if (!coupon) {
      return NextResponse.json({
        valid: false,
        message: 'Invalid coupon code. Please try another one.',
      });
    }

    if (!coupon.isActive) {
      return NextResponse.json({
        valid: false,
        message: 'This coupon is currently inactive.',
      });
    }

    if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
      return NextResponse.json({
        valid: false,
        message: 'This coupon has expired.',
      });
    }

    if (coupon.maxUses !== null && coupon.usedCount >= coupon.maxUses) {
      return NextResponse.json({
        valid: false,
        message: 'This coupon usage limit has been reached.',
      });
    }

    if (cartTotal < coupon.minAmount) {
      return NextResponse.json({
        valid: false,
        message: `${code} requires a minimum purchase of ₹${coupon.minAmount}.`,
      });
    }

    let discountAmount = 0;
    let message = '';

    if (coupon.discountType === 'PERCENTAGE') {
      discountAmount = Math.round(cartTotal * (coupon.value / 100));
      if (discountAmount > 1000) {
        discountAmount = 1000;
      }
      message = `${coupon.value}% discount applied successfully!`;
    } else if (coupon.discountType === 'FIXED') {
      discountAmount = coupon.value;
      message = `Flat ₹${coupon.value} discount applied successfully!`;
    } else if (coupon.discountType === 'FREE_SHIPPING') {
      discountAmount = 0;
      message = 'Free shipping applied!';
    }

    const newTotal = Math.max(0, cartTotal - discountAmount);

    return NextResponse.json({
      valid: true,
      couponCode: code,
      discountAmount,
      newTotal,
      message,
    });
  } catch (error) {
    console.error('Validate coupon error:', error);
    return NextResponse.json({ valid: false, message: 'Internal Server Error' }, { status: 500 });
  }
}
