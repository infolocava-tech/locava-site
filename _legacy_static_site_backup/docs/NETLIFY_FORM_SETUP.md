# Netlify Form Setup Guide

## ✅ What I've Fixed

### 1. **Contact Form Configuration**
- ✅ Removed incorrect `action="/contact"` attribute
- ✅ Added proper `action="/contact.html#form-submitted"` for better UX
- ✅ Form has `data-netlify="true"` attribute
- ✅ Form has `netlify-honeypot="bot-field"` for spam protection
- ✅ Hidden `form-name` input field for Netlify detection
- ✅ Honeypot field properly hidden

### 2. **JavaScript Form Handling**
- ✅ Updated to submit to `/` (root) as required by Netlify
- ✅ Proper success/error message display
- ✅ Form resets after successful submission
- ✅ Smooth scroll to success/error messages
- ✅ Button shows "Sending..." state during submission

### 3. **Success & Error Messages**
- ✅ Success message shows: "Thank you for reaching out! Your message has been sent successfully..."
- ✅ Error message shows: "Oops! Something went wrong..." with phone number fallback
- ✅ Both messages have "Send Another Message" / "Try Again" buttons

### 4. **Netlify Configuration**
- ✅ Created `netlify.toml` with proper settings
- ✅ Existing `_headers` file has proper security headers

---

## 🔧 How to Set Up Email Notifications in Netlify

### Step 1: Deploy Your Site to Netlify
1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Netlify
3. Deploy the site

### Step 2: Enable Form Notifications
1. Go to your Netlify dashboard
2. Select your site
3. Go to **Site settings** → **Forms**
4. You should see your "contact" form listed there after the first deployment

### Step 3: Set Up Email Notifications
1. In the Forms section, click on **Form notifications**
2. Click **Add notification**
3. Select **Email notification**
4. Configure:
   - **Email to notify**: `info@locava.ca`
   - **Event to listen for**: New form submission
   - **Form**: contact
5. Click **Save**

### Step 4: Customize Email Template (Optional)
You can customize the email template in Netlify:
1. Go to **Site settings** → **Forms** → **Form notifications**
2. Click on your email notification
3. Customize the subject line and email body
4. Use variables like `{{name}}`, `{{email}}`, `{{message}}`, etc.

---

## 📧 Email Forwarding Setup

Since you have email forwarding set up:
- **Primary Email**: `info@locava.ca`
- **Forwards to**: `info.locava@gmail.com`

Make sure:
1. ✅ Email forwarding is active in your domain DNS settings
2. ✅ Check spam folder in Gmail initially
3. ✅ Add Netlify's email address to your contacts to avoid spam filtering

---

## 🧪 Testing the Form

### Test Locally:
The form will NOT work locally because it requires Netlify's backend. You'll see errors in the console.

### Test on Netlify:
1. Deploy your site to Netlify
2. Go to your live site: `https://your-site.netlify.app/contact.html`
3. Fill out and submit the form
4. You should see the success message
5. Check your email at `info.locava@gmail.com`

### Check Form Submissions:
1. Go to Netlify dashboard
2. Select your site
3. Go to **Forms** tab
4. You'll see all form submissions listed there
5. You can download submissions as CSV

---

## 🔍 Troubleshooting

### Form Not Showing in Netlify Dashboard
**Solution**: Make sure you've deployed the site at least once. Netlify detects forms during the build process.

### Not Receiving Emails
**Possible causes**:
1. Email notification not set up in Netlify dashboard
2. Email going to spam folder
3. Email forwarding not working properly

**Solutions**:
1. Check Netlify dashboard → Forms → Form notifications
2. Check spam folder in Gmail
3. Test email forwarding by sending a test email to `info@locava.ca`
4. Verify form submissions are appearing in Netlify dashboard

### Form Shows Error Message
**Possible causes**:
1. Netlify form not detected during build
2. JavaScript fetch error
3. Network issue

**Solutions**:
1. Redeploy the site
2. Check browser console for errors
3. Verify form has `data-netlify="true"` attribute

### Success Message Not Showing
**Possible causes**:
1. JavaScript not loading
2. Element IDs don't match

**Solutions**:
1. Check browser console for JavaScript errors
2. Verify `form-success` and `form-error` elements exist in HTML
3. Clear browser cache and try again

---

## 📋 Form Fields Being Submitted

The contact form collects:
- **Name** (required)
- **Email** (required)
- **Phone** (optional)
- **Company** (optional)
- **Budget range** (required)
- **Project details** (required)

All these fields will be included in the email notification.

---

## 🎯 Next Steps

1. **Deploy to Netlify** if you haven't already
2. **Set up email notifications** in Netlify dashboard
3. **Test the form** on your live site
4. **Check your email** at `info.locava@gmail.com`
5. **Verify submissions** appear in Netlify dashboard

---

## 📞 Support

If you continue to have issues:
1. Check Netlify's form documentation: https://docs.netlify.com/forms/setup/
2. Contact Netlify support through your dashboard
3. Verify your email forwarding is working by sending a test email

---

## ✨ What Users Will See

### On Successful Submission:
- Form disappears
- Success message appears with checkmark icon
- Message: "Thank you for reaching out! Your message has been sent successfully. We'll get back to you within one business day with a roadmap and pricing."
- "Send Another Message" button to reset the form

### On Error:
- Form disappears
- Error message appears with warning icon
- Message: "Oops! Something went wrong. Sorry, your message couldn't be sent due to a technical issue. Please give us a call instead:"
- Phone number: (236) 995-0243
- "Try Again" button to show the form again

---

**Last Updated**: 2025-11-09

