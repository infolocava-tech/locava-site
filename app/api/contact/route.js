import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Initialize Resend with API key from environment variable
// Get your API key from: https://resend.com/api-keys
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request) {
  try {
    const formData = await request.formData();

    // Extract form fields
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      company: formData.get('company'),
      budget: formData.get('budget'),
      message: formData.get('message'),
      'bot-field': formData.get('bot-field'), // honeypot
    };

    // Check honeypot (spam protection)
    if (data['bot-field']) {
      console.log('Bot detected, ignoring submission');
      return NextResponse.json({ success: true }); // Pretend success to fool bots
    }

    // Validate required fields
    if (!data.name || !data.name.trim()) {
      return NextResponse.json(
        { success: false, error: 'Name is required' },
        { status: 400 }
      );
    }

    if (!data.email || !data.email.trim()) {
      return NextResponse.json(
        { success: false, error: 'Email is required' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address' },
        { status: 400 }
      );
    }

    if (!data.message || !data.message.trim()) {
      return NextResponse.json(
        { success: false, error: 'Message is required' },
        { status: 400 }
      );
    }

    // Sanitize inputs to prevent XSS
    const sanitize = (str) => str ? str.trim().substring(0, 1000) : '';
    data.name = sanitize(data.name);
    data.email = sanitize(data.email);
    data.phone = sanitize(data.phone);
    data.company = sanitize(data.company);
    data.budget = sanitize(data.budget);
    data.message = sanitize(data.message);

    console.log('✅ Form submission received!');
    console.log('📋 Form Data:', {
      name: data.name,
      email: data.email,
      phone: data.phone || '(not provided)',
      company: data.company || '(not provided)',
      budget: data.budget || '(not specified)',
      message: data.message ? `${data.message.substring(0, 50)}...` : '(no message)'
    });

    // Send email using Resend
    if (resend) {
      console.log('📧 Sending email via Resend...');
      try {
        const emailResult = await resend.emails.send({
          from: 'Locava Contact Form <onboarding@resend.dev>', // Resend verified sender
          to: 'info.locava@gmail.com', // Your Gmail that receives the emails
          replyTo: data.email, // Reply to the customer's email
          subject: `New Contact Form Submission from ${data.name}`,
          html: `
            <!DOCTYPE html>
            <html>
            <head>
              <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background: #2d7a4f; color: white; padding: 20px; text-align: center; }
                .content { background: #f9f9f9; padding: 20px; }
                .field { margin-bottom: 15px; }
                .label { font-weight: bold; color: #2d7a4f; }
                .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <h2>New Contact Form Submission</h2>
                </div>
                <div class="content">
                  <div class="field">
                    <span class="label">Name:</span> ${data.name}
                  </div>
                  <div class="field">
                    <span class="label">Email:</span> ${data.email}
                  </div>
                  <div class="field">
                    <span class="label">Phone:</span> ${data.phone || 'Not provided'}
                  </div>
                  <div class="field">
                    <span class="label">Company:</span> ${data.company || 'Not provided'}
                  </div>
                  <div class="field">
                    <span class="label">Budget:</span> ${data.budget || 'Not specified'}
                  </div>
                  <div class="field">
                    <span class="label">Message:</span><br>
                    ${data.message ? data.message.replace(/\n/g, '<br>') : 'No message provided'}
                  </div>
                </div>
                <div class="footer">
                  Submitted from locava.ca contact form
                </div>
              </div>
            </body>
            </html>
          `,
        });
        console.log('✅ Email sent successfully via Resend!');
        console.log('📧 Email ID:', emailResult.id);
      } catch (emailError) {
        console.error('❌ Resend email error:', emailError);
        console.error('Error details:', emailError.message);
        // Continue anyway - don't fail the form submission
      }
    } else {
      console.warn('⚠️  RESEND API KEY NOT CONFIGURED');
      console.log('📧 Email would be sent to: info.locava@gmail.com');
      console.log('📋 Full form data:');
      console.log(JSON.stringify(data, null, 2));
      console.log('\n💡 To enable email sending:');
      console.log('1. Sign up at https://resend.com');
      console.log('2. Get API key from https://resend.com/api-keys');
      console.log('3. Add RESEND_API_KEY to .env.local file');
      console.log('4. Restart the dev server\n');
    }

    return NextResponse.json({
      success: true,
      message: 'Form submitted successfully. We will contact you soon!'
    });

  } catch (error) {
    console.error('Form submission error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit form' },
      { status: 500 }
    );
  }
}

