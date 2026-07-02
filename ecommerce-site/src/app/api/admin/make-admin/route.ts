import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json({ message: 'Missing email parameter' }, { status: 400 });
    }

    const emailClean = email.toLowerCase().trim();

    // Upsert the user to ensure a record exists and make them an ADMIN
    const updatedUser = await prisma.user.upsert({
      where: { email: emailClean },
      update: { role: 'ADMIN' },
      create: {
        id: `usr_demo_${Date.now()}`, // Temporary identifier until synced with Clerk
        email: emailClean,
        name: emailClean.split('@')[0],
        role: 'ADMIN'
      }
    });

    return NextResponse.json({
      success: true,
      message: `${emailClean} is now configured as ADMIN. Please refresh and re-login to update session!`,
      user: updatedUser
    });

  } catch (error) {
    console.error('Make admin error:', error);
    return NextResponse.json({ message: error instanceof Error ? error.message : 'Internal Server Error' }, { status: 500 });
  }
}
