# Google Sheets Contact Form Integration Guide

## Overview
This guide will help you connect your contact form to Google Sheets and receive email notifications when someone submits the form.

---

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Portfolio Contact Form Submissions"
4. In the first row, add these column headers:
   - A1: `Timestamp`
   - B1: `Name`
   - C1: `Email`
   - D1: `Message`

---

## Step 2: Create Google Apps Script

1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete any existing code in the editor
3. Copy and paste the following code:

```javascript
function doPost(e) {
  try {
    // Get the active spreadsheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Add a new row with the form data
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name,
      data.email,
      data.message
    ]);
    
    // Send email notification
    sendEmailNotification(data);
    
    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      message: 'Form submitted successfully'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Return error response
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function sendEmailNotification(data) {
  // Replace with your email address
  const YOUR_EMAIL = 'your.email@gmail.com';
  
  const subject = `New Contact Form Submission from ${data.name}`;
  
  const body = `
You have received a new message from your portfolio contact form!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📧 CONTACT FORM SUBMISSION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 Name: ${data.name}
📧 Email: ${data.email}
📅 Date: ${new Date(data.timestamp).toLocaleString()}

💬 Message:
${data.message}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Reply to: ${data.email}
  `;
  
  // Send email
  MailApp.sendEmail({
    to: YOUR_EMAIL,
    subject: subject,
    body: body
  });
}

// Optional: Test function to verify everything works
function testEmail() {
  const testData = {
    name: 'Test User',
    email: 'test@example.com',
    message: 'This is a test message',
    timestamp: new Date().toISOString()
  };
  
  sendEmailNotification(testData);
  Logger.log('Test email sent!');
}
```

4. **Important**: Replace `'your.email@gmail.com'` with your actual email address in the `sendEmailNotification` function

---

## Step 3: Deploy the Apps Script

1. Click the **Deploy** button (top right) → **New deployment**
2. Click the gear icon ⚙️ next to "Select type" → Choose **Web app**
3. Configure the deployment:
   - **Description**: "Portfolio Contact Form Handler"
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
4. Click **Deploy**
5. **Authorize access**: 
   - Click "Authorize access"
   - Choose your Google account
   - Click "Advanced" → "Go to [project name] (unsafe)"
   - Click "Allow"
6. **Copy the Web App URL** - it will look like:
   ```
   https://script.google.com/macros/s/AKfycby.../exec
   ```
7. Keep this URL safe - you'll need it for the next step

---

## Step 4: Update Your Contact Form

1. Open your `Contact.tsx` file
2. Find this line:
   ```typescript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
   ```
3. Replace `'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'` with the Web App URL you copied in Step 3
4. Save the file

---

## Step 5: Test the Integration

1. Make sure your development server is running:
   ```bash
   npm run dev
   ```
2. Navigate to the Contact section
3. Fill out and submit the form
4. Check your Google Sheet - a new row should appear with the submission
5. Check your email - you should receive a notification

---

## Troubleshooting

### Issue: Form submits but nothing appears in Google Sheet

**Solutions:**
1. Make sure you deployed the script as a **Web app** (not API executable)
2. Verify "Who has access" is set to **Anyone**
3. Check if you authorized the script properly
4. Try redeploying the script (Deploy → Manage deployments → Edit → Deploy)

### Issue: Not receiving email notifications

**Solutions:**
1. Verify you replaced `'your.email@gmail.com'` with your actual email
2. Check your spam folder
3. Test the email function manually:
   - In Apps Script editor, select `testEmail` function from dropdown
   - Click Run (▶️)
   - Check your email

### Issue: CORS errors in browser console

**Solution:**
The code uses `mode: 'no-cors'` which should prevent CORS errors. This is expected behavior when posting to Google Apps Script.

### Issue: Script execution time exceeds limit

**Solution:**
This should rarely happen with simple form submissions. If it does:
1. Remove any heavy operations from the script
2. Consider using simpler email notifications

---

## Optional Enhancements

### 1. Add Auto-Reply Email
Add this function to send an automatic thank you email to the person who submitted the form:

```javascript
function sendAutoReply(data) {
  const subject = 'Thank you for reaching out!';
  
  const body = `
Hi ${data.name},

Thank you for your message! I've received your inquiry and will get back to you within 24-48 hours.

Best regards,
Your Name

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
This is an automated response. Please do not reply to this email.
  `;
  
  MailApp.sendEmail({
    to: data.email,
    subject: subject,
    body: body
  });
}
```

Then call it in the `doPost` function after `sendEmailNotification(data)`:
```javascript
sendAutoReply(data);
```

### 2. Add Data Validation
Add spam protection by checking for suspicious patterns:

```javascript
function isValidSubmission(data) {
  // Check if all required fields are present
  if (!data.name || !data.email || !data.message) {
    return false;
  }
  
  // Check for minimum message length
  if (data.message.length < 10) {
    return false;
  }
  
  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    return false;
  }
  
  return true;
}
```

Use it in `doPost`:
```javascript
if (!isValidSubmission(data)) {
  return ContentService.createTextOutput(JSON.stringify({
    status: 'error',
    message: 'Invalid form data'
  })).setMimeType(ContentService.MimeType.JSON);
}
```

### 3. Add Slack Notifications
If you use Slack, you can get notifications there too:

```javascript
function sendSlackNotification(data) {
  const SLACK_WEBHOOK_URL = 'your_slack_webhook_url_here';
  
  const payload = {
    text: `🔔 New contact form submission from ${data.name}`,
    blocks: [
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*New Contact Form Submission*\n*Name:* ${data.name}\n*Email:* ${data.email}\n*Message:* ${data.message}`
        }
      }
    ]
  };
  
  UrlFetchApp.fetch(SLACK_WEBHOOK_URL, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload)
  });
}
```

---

## Security Best Practices

1. **Never commit your Google Apps Script URL** to public repositories
2. Consider adding environment variables for production:
   ```typescript
   const GOOGLE_SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || '';
   ```
3. Add rate limiting to prevent spam
4. Regularly review your Google Sheet for suspicious submissions
5. Keep your Apps Script updated and monitor execution logs

---

## Alternative Solutions

If Google Sheets doesn't work for you, consider these alternatives:

1. **FormSpree** - https://formspree.io/ (free tier available)
2. **Emailjs** - https://www.emailjs.com/ (free tier: 200 emails/month)
3. **Netlify Forms** - Built-in if you deploy on Netlify
4. **Vercel + API Routes** - If you're using Next.js
5. **Supabase** - Free PostgreSQL database with real-time features

---

## Support

If you encounter issues:
1. Check the Apps Script execution logs (View → Executions)
2. Test the script manually using the `testEmail` function
3. Verify all URLs and email addresses are correct
4. Make sure your Google account has proper permissions

---

**Setup Complete!** 🎉

You should now receive notifications whenever someone submits your contact form, and all submissions will be saved to your Google Sheet for future reference.
