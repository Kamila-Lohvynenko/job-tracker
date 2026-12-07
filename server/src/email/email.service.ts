import { Injectable } from '@nestjs/common';

const BREVO_EMAIL_URL = 'https://api.brevo.com/v3/smtp/email';

@Injectable()
export class EmailService {
  async sendVerificationEmail(email: string, code: string) {
    const apiKey = process.env.BREVO_API_KEY;
    const from = process.env.SMTP_FROM;

    if (!apiKey) {
      throw new Error('BREVO_API_KEY is not configured');
    }

    if (!from) {
      throw new Error('SMTP_FROM is not configured');
    }

    const response = await fetch(BREVO_EMAIL_URL, {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'api-key': apiKey,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        sender: { email: from, name: 'No Reply' },
        to: [{ email }],
        subject: 'Verify Your Email',
        textContent: `Your verification code is: ${code}`,
        htmlContent: `<p>Your verification code is: <b>${code}</b></p>`,
      }),
    });

    if (!response.ok) {
      const responseBody = await response.text();
      throw new Error(`Brevo API error (${response.status}): ${responseBody}`);
    }
  }
}
