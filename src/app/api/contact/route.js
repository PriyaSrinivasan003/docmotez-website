import nodemailer from 'nodemailer'

export async function POST(request) {
  try {
    const body = await request.json()
    const { name, email, phone, department, preferredMode, message } = body

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '465'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from: `"DocMotez Contact" <${process.env.SMTP_USER}>`,
      to: 'reachus@thenxtgenacademy.in',
      replyTo: email,
      subject: `[DocMotez] New Inquiry: ${department}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;">
          <h2 style="color:#1a3c6b;border-bottom:2px solid #c9a227;padding-bottom:8px;">
            New Clinical Inquiry – DocMotez
          </h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;color:#666;width:160px;"><strong>Name</strong></td><td style="padding:8px 0;">${name}</td></tr>
            <tr><td style="padding:8px 0;color:#666;"><strong>Email</strong></td><td style="padding:8px 0;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding:8px 0;color:#666;"><strong>Phone</strong></td><td style="padding:8px 0;">${phone || '—'}</td></tr>
            <tr><td style="padding:8px 0;color:#666;"><strong>Department</strong></td><td style="padding:8px 0;">${department}</td></tr>
            <tr><td style="padding:8px 0;color:#666;"><strong>Preferred Mode</strong></td><td style="padding:8px 0;">${preferredMode}</td></tr>
          </table>
          <div style="margin-top:16px;">
            <strong style="color:#666;">Message:</strong>
            <p style="background:#f5f5f5;padding:12px;border-radius:6px;margin-top:6px;">${message.replace(/\n/g, '<br/>')}</p>
          </div>
          <p style="font-size:12px;color:#999;margin-top:24px;">Sent via DocMotez website contact form.</p>
        </div>
      `,
    })

    return Response.json({ success: true })
  } catch (err) {
    console.error('Contact form email error:', err)
    return Response.json({ success: false, error: 'Failed to send message.' }, { status: 500 })
  }
}
