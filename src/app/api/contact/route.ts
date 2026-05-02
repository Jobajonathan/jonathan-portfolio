import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email and message are required.' }, { status: 400 })
    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 })
    }

    const RESEND_API_KEY = process.env.RESEND_API_KEY

    if (RESEND_API_KEY) {
      const resend = new Resend(RESEND_API_KEY)
      await resend.emails.send({
        from: 'Portfolio Contact <portfolio@jonathan.theryters.com>',
        to: 'ainajonathanjoba@gmail.com',
        replyTo: email,
        subject: `[Portfolio] ${subject || 'New message from ' + name}`,
        html: `
          <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 2rem; background: #f8f9fb; border-radius: 12px;">
            <div style="background: #0f2a4a; padding: 1.5rem 2rem; border-radius: 8px 8px 0 0; margin: -2rem -2rem 2rem;">
              <h1 style="color: #C9A84C; font-size: 1.1rem; margin: 0; font-weight: 800;">New message from your portfolio</h1>
            </div>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 1.5rem;">
              <tr><td style="padding: 0.5rem 0; color: #6b7280; font-size: 0.85rem; width: 100px;"><strong>From</strong></td><td style="padding: 0.5rem 0; color: #0d1117;">${name}</td></tr>
              <tr><td style="padding: 0.5rem 0; color: #6b7280; font-size: 0.85rem;"><strong>Email</strong></td><td style="padding: 0.5rem 0;"><a href="mailto:${email}" style="color: #C9A84C;">${email}</a></td></tr>
              ${subject ? `<tr><td style="padding: 0.5rem 0; color: #6b7280; font-size: 0.85rem;"><strong>Subject</strong></td><td style="padding: 0.5rem 0; color: #0d1117;">${subject}</td></tr>` : ''}
            </table>
            <div style="background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; padding: 1.25rem; margin-bottom: 1.5rem;">
              <p style="margin: 0; color: #374151; line-height: 1.75; white-space: pre-wrap;">${message.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
            </div>
            <a href="mailto:${email}?subject=Re: ${encodeURIComponent(subject || 'Your message')}" style="display: inline-block; background: #C9A84C; color: #fff; padding: 0.6rem 1.25rem; border-radius: 100px; text-decoration: none; font-weight: 700; font-size: 0.875rem;">
              Reply to ${name} →
            </a>
            <p style="color: #9ca3af; font-size: 0.75rem; margin-top: 1.5rem;">Sent from jonathan.theryters.com</p>
          </div>
        `,
      })
    } else {
      // Log to console if no Resend key (dev mode)
      console.log('[Contact Form]', { name, email, subject, message })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[Contact API Error]', err)
    return NextResponse.json({ error: 'Failed to send message. Please email directly.' }, { status: 500 })
  }
}
