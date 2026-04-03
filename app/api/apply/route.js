import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialize Resend if an API key is provided
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const contactEmail = process.env.CONTACT_EMAIL_TO || 'hello@bharatperpetual.com';

/**
 * POST /api/apply
 * Receives job application form submissions and writes them to Firestore.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, role, linkedin, portfolio, experience, coverLetter } = body;

    // Basic server-side validation
    if (!name || !email || !phone || !role || !experience || !coverLetter) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (coverLetter.length < 50) {
      return NextResponse.json({ error: 'Cover letter is too short' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    const application = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      role,
      linkedin: linkedin?.trim() || '',
      portfolio: portfolio?.trim() || '',
      experience,
      coverLetter: coverLetter.trim(),
      appliedAt: new Date().toISOString(),
      status: 'new', // new | screening | interview | offer | rejected
      source: 'website-careers-form',
    };

    // 1. Write to Firestore (if Firebase is configured)
    if (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
      try {
        const { db } = await import('@/lib/firebase');
        const { collection, addDoc } = await import('firebase/firestore');
        await addDoc(collection(db, 'jobApplications'), application);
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
          subject: `New Job Application: ${role} - ${name}`,
          html: `
            <h2>New Job Application Received</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Applied Role:</strong> ${role}</p>
            <p><strong>Experience:</strong> ${experience}</p>
            <p><strong>LinkedIn:</strong> ${linkedin || 'N/A'}</p>
            <p><strong>Portfolio:</strong> ${portfolio || 'N/A'}</p>
            <h3>Cover Letter:</h3>
            <p>${coverLetter}</p>
          `
        });
      } catch (emailError) {
        console.error('Resend email failed:', emailError);
      }
    }

    if (process.env.NODE_ENV === 'development') {
      console.log('[Job Application Submission]', application);
    }

    return NextResponse.json(
      { success: true, message: 'Application received! We will review your profile and get back to you within 5 business days.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('[Apply API Error]', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
