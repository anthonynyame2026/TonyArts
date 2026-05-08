import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, message, subject, name, phone } = body

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    // Create custom email content based on the form type
    const isContactForm = !!name || !!phone || !!message
    const emailSubject = subject || (isContactForm ? 'New Contact Form Submission' : 'New Newsletter Subscription')
    
    const htmlContent = isContactForm 
      ? `
        <div style="font-family: serif; padding: 20px; color: #333;">
          <h2 style="color: #c4a46d;">New Message from Anthony Nyame(Tony Arts)  </h2>
          <p><strong>Name:</strong> ${name || 'N/A'}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Message:</strong></p>
          <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid #c4a46d;">
            ${message}
          </div>
        </div>
      `
      : `
        <div style="font-family: serif; padding: 20px; color: #333;">
          <h2 style="color: #c4a46d;">New Newsletter Subscription</h2>
          <p>Someone just joined the Anthony Nyame(Tony Arts)   community.</p>
          <p><strong>Email:</strong> ${email}</p>
        </div>
      `

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: emailSubject,
      html: htmlContent,
    }

    await transporter.sendMail(mailOptions)

    return NextResponse.json({ success: true, message: 'Message sent successfully' }, { status: 200 })
  } catch (error) {
    console.error('Nodemailer error:', error)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
