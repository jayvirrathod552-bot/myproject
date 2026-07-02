import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

// Create support ticket (Customer facing)
export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ message: 'Missing fields' }, { status: 400 });
    }

    const newTicket = await prisma.supportTicket.create({
      data: {
        name,
        email,
        subject,
        message,
        status: 'OPEN'
      }
    });

    return NextResponse.json({ success: true, ticket: newTicket }, { status: 201 });
  } catch (error) {
    console.error('Support ticket creation error:', error);
    return NextResponse.json({ message: error instanceof Error ? error.message : 'Internal Server Error' }, { status: 500 });
  }
}

// Fetch all support tickets (Admin facing)
export async function GET() {
  try {
    const tickets = await prisma.supportTicket.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json({ success: true, tickets });
  } catch (error) {
    console.error('Fetch support tickets error:', error);
    return NextResponse.json({ message: error instanceof Error ? error.message : 'Internal Server Error' }, { status: 500 });
  }
}

// Update support ticket / Reply (Admin facing)
export async function PUT(req: Request) {
  try {
    const { ticketId, status, response, assignedTo } = await req.json();

    if (!ticketId) {
      return NextResponse.json({ message: 'Missing ticketId' }, { status: 400 });
    }

    const updatedTicket = await prisma.supportTicket.update({
      where: { id: ticketId },
      data: {
        status: status || undefined,
        response: response || undefined,
        assignedTo: assignedTo || undefined
      }
    });

    return NextResponse.json({ success: true, ticket: updatedTicket });
  } catch (error) {
    console.error('Update support ticket error:', error);
    return NextResponse.json({ message: error instanceof Error ? error.message : 'Internal Server Error' }, { status: 500 });
  }
}
