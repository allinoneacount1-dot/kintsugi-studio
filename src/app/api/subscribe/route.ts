import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required.' },
        { status: 400 }
      );
    }

    if (typeof email !== 'string' || email.length > 300) {
      return NextResponse.json(
        { error: 'Invalid email.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    // TODO: Replace with real newsletter service (ConvertKit, Mailchimp, etc.)
    console.log('[Newsletter Subscription]', { email });

    return NextResponse.json(
      { message: 'Thank you for subscribing to our newsletter.' },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body.' },
      { status: 400 }
    );
  }
}