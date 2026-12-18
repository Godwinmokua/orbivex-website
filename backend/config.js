/**
 * Orbivex Technologies – Node.js Configuration
 * Loads SMTP + mail settings from the project-root .env file.
 */

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const port = parseInt(process.env.SMTP_PORT || '587', 10);
const secure = port === 465 || String(process.env.SMTP_ENCRYPTION || '').toLowerCase() === 'ssl';

module.exports = {
  server: {
    port: parseInt(process.env.PORT || '3000', 10)
  },
  smtp: {
    host: process.env.SMTP_HOST || 'localhost',
    port,
    secure,
    auth: {
      user: process.env.SMTP_USERNAME || '',
      pass: process.env.SMTP_PASSWORD || ''
    },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 30000
  },
  mailFrom: {
    address: process.env.MAIL_FROM_ADDRESS || 'no-reply@orbivextechnologies.co.ke',
    name: process.env.MAIL_FROM_NAME || 'Orbivex Technologies'
  },
  inquiryEmail: process.env.INQUIRY_EMAIL || 'inquiry@orbivextechnologies.co.ke',
  supportEmail: process.env.SUPPORT_EMAIL || 'support@orbivextechnologies.co.ke',
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '300000', 10),
    max: parseInt(process.env.RATE_LIMIT_MAX || '5', 10)
  }
};