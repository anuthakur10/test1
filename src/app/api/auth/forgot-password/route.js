import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // In production, send actual reset email here
    console.log(`Password reset requested for: ${email}`);

    return NextResponse.json({
      message: 'If an account exists with that email, you will receive a reset link shortly.',
    });
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
