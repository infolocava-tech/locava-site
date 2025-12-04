# Contact Form Setup Guide

## Overview
The contact form now uses a Next.js API route with Resend for email delivery instead of Netlify Forms.

## Why the Change?
- Netlify Forms v5 requires migration steps that don't apply to our use case
- Using Next.js API routes gives us more control
- Resend is a modern, reliable email API built for Next.js

## Setup Instructions

### 1. Sign up for Resend (FREE)
1. Go to https://resend.com
2. Sign up for a free account
3. Verify your email address

### 2. Get Your API Key
1. Go to https://resend.com/api-keys
2. Click "Create API Key"
3. Give it a name (e.g., "Locava Production")
4. Copy the API key (starts with `re_`)

### 3. Add API Key to Netlify
1. Go to your Netlify dashboard
2. Select your site
3. Go to "Site settings" → "Environment variables"
4. Click "Add a variable"
5. Name: `RESEND_API_KEY`
6. Value: Paste your Resend API key
7. Click "Save"

### 4. Verify Your Domain (Optional but Recommended)
By default, Resend sends from `onboarding@resend.dev`. To send from `info@locava.ca`:

1. Go to https://resend.com/domains
2. Click "Add Domain"
3. Enter `locava.ca`
4. Follow the DNS setup instructions
5. Once verified, update the API route:
   - Change `from: 'Locava Contact Form <onboarding@resend.dev>'`
   - To `from: 'Locava <info@locava.ca>'`

## How It Works

### Form Submission Flow:
1. User fills out contact form on `/contact`
2. JavaScript intercepts form submission
3. Form data is sent to `/api/contact` (Next.js API route)
4. API route validates data and checks honeypot
5. Email is sent via Resend to `info.locava@gmail.com`
6. User sees success message

### Email Details:
- **To:** info.locava@gmail.com (your Gmail)
- **From:** onboarding@resend.dev (or info@locava.ca if domain verified)
- **Reply-To:** Customer's email address
- **Subject:** "New Contact Form Submission from [Name]"

## Testing

### Local Testing:
1. Create `.env.local` file in the project root
2. Add your Resend API key:
   ```
   RESEND_API_KEY=re_your_api_key_here
   ```
3. Run `npm run dev`
4. Go to http://localhost:3000/contact
5. Submit the form
6. Check your Gmail for the email

### Production Testing:
1. Deploy to Netlify (API key should be in environment variables)
2. Go to your live site's contact page
3. Submit a test form
4. Check your Gmail

## Troubleshooting

### Form submits but no email received:
- Check Netlify environment variables (RESEND_API_KEY is set)
- Check Resend dashboard for delivery logs
- Check Gmail spam folder
- Check browser console for errors

### "Form submission failed" error:
- Check browser console for detailed error
- Check Netlify function logs
- Verify API key is correct

### Double submission issue (fixed):
- The form now properly handles submission on first try
- Success message shows immediately after successful submission
- Form is reset and hidden after submission

## Free Tier Limits
Resend free tier includes:
- 3,000 emails per month
- 100 emails per day
- Perfect for contact forms!

## Alternative: Keep Using Netlify Forms

If you prefer to use Netlify Forms instead:
1. Remove the API route (`app/api/contact/route.js`)
2. Add `data-netlify="true"` back to the form in `contact.html`
3. Update `scripts.js` to submit to `/` instead of `/api/contact`
4. Follow Netlify's Forms v5 migration guide

## Support
- Resend Docs: https://resend.com/docs
- Resend Support: https://resend.com/support
- Next.js API Routes: https://nextjs.org/docs/app/building-your-application/routing/route-handlers

