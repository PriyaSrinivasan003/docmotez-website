import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

const DEFAULT_TO_EMAIL = 'info@docmotez.com'

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(request) {
  try {
    const body = await request.json()
    const name = String(body.name ?? '').trim()
    const email = String(body.email ?? '').trim()
    const phone = String(body.phone ?? '').trim()
    const department = String(body.department ?? 'General Patient Inquiries').trim()
    const preferredMode = String(body.preferredMode ?? 'In-Clinic Appointment').trim()
    const message = String(body.message ?? '').trim()

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Full Name, Email Address, and Message are required.' },
        { status: 400 }
      )
    }

    const smtpHost = process.env.SMTP_HOST
    const smtpPort = Number(process.env.SMTP_PORT || 587)
    const smtpUser = process.env.SMTP_USER
    const smtpPass = process.env.SMTP_PASS

    if (!smtpHost || !smtpUser || !smtpPass) {
      return NextResponse.json(
        { error: 'SMTP configuration is missing on the server.' },
        { status: 500 }
      )
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    const toAddress = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL
    const fromAddress = process.env.SMTP_FROM || smtpUser
    const subject = `Clinical Inquiry: ${department} - ${name}`

    const textContent = [
      'New Clinical Inquiry',
      '====================',
      `Full Name: ${name}`,
      `Email Address: ${email}`,
      `Phone Number: ${phone || 'Not provided'}`,
      `Department / Purpose: ${department}`,
      `Preferred Consultation Format: ${preferredMode}`,
      '',
      'Message / Clinical Summary:',
      message,
    ].join('\n')

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; color: #1e293b; max-width: 640px; margin: 0 auto;">
        <h2 style="color: #0f172a; border-bottom: 2px solid #0284c7; padding-bottom: 8px;">
          New Clinical Inquiry
        </h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 220px;">Full Name:</td>
            <td style="padding: 8px 0;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Email Address:</td>
            <td style="padding: 8px 0;">${escapeHtml(email)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Phone Number:</td>
            <td style="padding: 8px 0;">${escapeHtml(phone || 'Not provided')}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Department / Purpose:</td>
            <td style="padding: 8px 0;">${escapeHtml(department)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Preferred Consultation Format:</td>
            <td style="padding: 8px 0;">${escapeHtml(preferredMode)}</td>
          </tr>
        </table>
        <div style="margin-top: 16px; padding: 12px; background-color: #f8fafc; border-left: 4px solid #0284c7;">
          <p style="margin: 0 0 6px; font-weight: bold;">Message / Clinical Summary:</p>
          <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      </div>
    `

    await transporter.sendMail({
      from: fromAddress,
      to: toAddress,
      replyTo: email,
      subject,
      text: textContent,
      html: htmlContent,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to send contact email:', error)
    return NextResponse.json(
      { error: 'Failed to send email. Please try again later.' },
      { status: 500 }
    )
  }
}
