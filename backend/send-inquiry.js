/**
 * Orbivex Technologies – Inquiry Endpoint
 * Express router that validates input, sends the company notification
 * and customer acknowledgment via Nodemailer, and returns JSON.
 */

const express = require('express');
const nodemailer = require('nodemailer');
const config = require('./config');
const companyTemplate = require('./email-templates/company-notification');
const customerTemplate = require('./email-templates/customer-acknowledgment');

const router = express.Router();

/* --------------------------------------------------------------------------
   Nodemailer transporter (single reusable instance)
   -------------------------------------------------------------------------- */
const transporter = nodemailer.createTransport({
  host: config.smtp.host,
  port: config.smtp.port,
  secure: config.smtp.secure,
  auth: config.smtp.auth,
  connectionTimeout: config.smtp.connectionTimeout,
  greetingTimeout: config.smtp.greetingTimeout,
  socketTimeout: config.smtp.socketTimeout,
  tls: {
    // Local testing convenience only; keep true (default) in production
    rejectUnauthorized: process.env.NODE_ENV !== 'development'
  }
});

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */
function clean(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, maxLen || 2000);
}

function isValidEmail(email) {
  return typeof email === 'string'
    && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    && !/[\r\n]/.test(email);
}

/* --------------------------------------------------------------------------
   GET /api/inquiry → 405 (endpoint only accepts POST)
   -------------------------------------------------------------------------- */
router.get('/inquiry', function (req, res) {
  res.status(405).json({ success: false, message: 'Method not allowed. Use POST.' });
});

/* --------------------------------------------------------------------------
   POST /api/inquiry
   -------------------------------------------------------------------------- */
router.post('/inquiry', async function (req, res) {
  try {
    const body = req.body || {};

    /* Honeypot */
    if (typeof body.website === 'string' && body.website.trim() !== '') {
      return res.status(400).json({ success: false, message: 'Spam detected.' });
    }

    /* Collect + sanitize */
    const name = clean(body.name, 150);
    const company = clean(body.company, 150);
    const email = String(body.email || '').trim().toLowerCase();
    const phone = clean(body.phone, 40);
    const subject = clean(body.subject, 200);
    const service = clean(body.service, 120);
    const budget = clean(body.budget, 80);
    const message = String(body.message || '').trim().slice(0, 5000);
    const privacy = body.privacy === true
      || body.privacy === 'true'
      || body.privacy === '1'
      || body.privacy === 'on';

    /* Validate */
    if (!isValidEmail(email)) {
      return res.status(422).json({ success: false, message: 'Please provide a valid email address.' });
    }
    if (!name || !phone || !subject || !service || !message || !privacy) {
      return res.status(422).json({
        success: false,
        message: 'Please complete all required fields and accept the Privacy Policy.'
      });
    }
    if (message.length < 10) {
      return res.status(422).json({
        success: false,
        message: 'Please provide a brief description of your project (at least 10 characters).'
      });
    }

    /* Build template data */
    const inquiryData = {
      name,
      company: company || 'Not provided',
      email,
      phone,
      subject,
      service,
      budget: budget || 'Not specified',
      message,
      submitted_at: new Date().toISOString(),
      ip: req.ip || 'Unknown'
    };

    const companyMail = companyTemplate.render(inquiryData);
    const customerMail = customerTemplate.render(inquiryData);

    /* 1. Company notification (must succeed) */
    await transporter.sendMail({
      from: `"${config.mailFrom.name}" <${config.mailFrom.address}>`,
      to: config.inquiryEmail,
      replyTo: `"${name}" <${email}>`,
      subject: companyMail.subject,
      text: companyMail.text,
      html: companyMail.html
    });

    /* 2. Customer acknowledgment (must succeed) */
    await transporter.sendMail({
      from: `"${config.mailFrom.name}" <${config.mailFrom.address}>`,
      to: `"${name}" <${email}>`,
      replyTo: `"Orbivex Technologies Support" <${config.supportEmail}>`,
      subject: customerMail.subject,
      text: customerMail.text,
      html: customerMail.html
    });

    return res.status(200).json({ success: true, message: 'Your inquiry has been sent successfully.' });

  } catch (err) {
    console.error('[Orbivex] send-inquiry error:', err && err.message ? err.message : err);
    return res.status(500).json({
      success: false,
      message: 'We could not deliver your inquiry via email right now. Please try again or contact us via WhatsApp at +254747691046.'
    });
  }
});

module.exports = router;