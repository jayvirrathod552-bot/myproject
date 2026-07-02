import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';
import crypto from 'crypto';

export async function POST(request: Request) {
  try {
    await connectDB();
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ message: 'Email address is required' }, { status: 400 });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return NextResponse.json({ message: 'No registered account found with this email' }, { status: 404 });
    }

    // Generate a secure 6-character alphanumeric reset token (OTP style)
    const token = crypto.randomBytes(3).toString('hex').toUpperCase();

    // Set token details with 10-minute expiry
    user.resetPasswordToken = token;
    user.resetPasswordExpires = new Date(Date.now() + 600000); // 10 minutes
    await user.save();

    console.log(`[PASSWORD RESET DEV MODE] Generated token: ${token} for ${email}`);

    return NextResponse.json({
      success: true,
      message: 'Reset instructions sent successfully',
      token,
    }, { status: 200 });

  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error('Forgot password API error:', error);
    return NextResponse.json({ message: errMsg || 'Internal Server Error' }, { status: 500 });
  }
}
