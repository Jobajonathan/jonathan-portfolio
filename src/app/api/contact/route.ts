import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 })
    }

    // If you want to send emails, add Resend/Nodemailer here.
    // For now, log and return success (wire up email provider later).
    console.log('[Contact Form]', { name, email, subject, message })

    // Example with Resend (uncomment and install 'resend' when ready):
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({
    //   from: 'portfolio@jonathan.theryters.com',
    //   to: 'ainajonathanjoba@gmail.com',
    //   subject: `Portfolio contact: ${subject || 'New message'}`,
    //   html: `<p><strong>From:</strong> ${name} (${email})</p><p>${message.replace(/\n/g, '<br>')}</p>`,
    // })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[Contact Form Error]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
