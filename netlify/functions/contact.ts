import { Handler } from '@netlify/functions';
import Airtable from 'airtable';

// Rate limiting storage (in-memory, resets on cold start)
const requestCounts = new Map<string, { count: number; resetTime: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const limit = requestCounts.get(ip);

  if (!limit || now > limit.resetTime) {
    requestCounts.set(ip, { count: 1, resetTime: now + 60000 }); // 1 minute
    return true;
  }

  if (limit.count >= 5) { // 5 requests per minute
    return false;
  }

  limit.count++;
  return true;
}

export const handler: Handler = async (event) => {
  // Only allow POST
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  // Get client IP
  const ip = event.headers['x-forwarded-for'] || event.headers['client-ip'] || 'unknown';

  // Rate limiting
  if (!checkRateLimit(ip)) {
    return {
      statusCode: 429,
      body: JSON.stringify({ error: 'Too many requests. Please try again later.' }),
    };
  }

  try {
    const data = JSON.parse(event.body || '{}');
    const { name, email, message } = data;

    // Validate input
    if (!name || !email || !message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'All fields are required' }),
      };
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Invalid email format' }),
      };
    }

    // Validate message length
    if (message.length < 10 || message.length > 1000) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Message must be between 10 and 1000 characters' }),
      };
    }

    // Configure Airtable (API key from environment variable)
    const base = new Airtable({ 
      apiKey: process.env.AIRTABLE_API_KEY 
    }).base(process.env.AIRTABLE_BASE_ID!);

    // Submit to Airtable
    await base(process.env.AIRTABLE_TABLE_NAME || 'Submissions').create([
      {
        fields: {
          Name: name.trim(),
          Email: email.toLowerCase().trim(),
          Message: message.trim(),
          Status: 'New',
        },
      },
    ]);

    return {
      statusCode: 200,
      body: JSON.stringify({ 
        success: true, 
        message: 'Message sent successfully!' 
      }),
    };

  } catch (error: any) {
    console.error('Airtable submission error:', error);
    
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: 'Failed to submit form. Please try again.' 
      }),
    };
  }
};
