import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialize Resend if an API key is provided
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const contactEmail = process.env.CONTACT_EMAIL_TO || 'hello@bharatperpetual.com';

/**
 * POST /api/contact
 * Receives contact form submissions and writes them to Firestore.
 * Falls back gracefully if Firebase is not configured.
 * Also sends an email to the owner if RESEND_API_KEY is configured.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, company, phone, service, message } = body;

    // Basic server-side validation
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (message.length < 20) {
      return NextResponse.json({ error: 'Message is too short' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    const submission = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      company: company?.trim() || '',
      phone: phone?.trim() || '',
      service: service || '',
      message: message.trim(),
      submittedAt: new Date().toISOString(),
      source: 'website-contact-form',
    };

    // 1. Write to Firestore (if Firebase is configured)
    if (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
      try {
        const { db } = await import('@/lib/firebase');
        const { collection, addDoc } = await import('firebase/firestore');
        await addDoc(collection(db, 'contacts'), submission);
      } catch (firebaseError) {
        console.error('Firestore write failed:', firebaseError.message);
      }
    }

    // 2. Send Email via Resend (if configured)
    if (resend) {
      try {
        await resend.emails.send({
          from: 'Website Form <onboarding@resend.dev>', // Replace with your verified domain in production
          to: [contactEmail],
          subject: `New Lead: ${service || 'General Inquiry'} - ${name}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
            <p><strong>Company:</strong> ${company || 'N/A'}</p>
            <p><strong>Requested Service:</strong> ${service || 'N/A'}</p>
            <h3>Message:</h3>
            <p>${message}</p>
          `
        });
      } catch (emailError) {
        console.error('Resend email failed:', emailError);
      }
    }

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('[Contact Form Submission]', submission);
    }

    return NextResponse.json(
      { success: true, message: 'Your message has been received. We will get back to you within 48 hours.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('[Contact API Error]', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
