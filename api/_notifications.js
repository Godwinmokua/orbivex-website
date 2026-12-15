import nodemailer from 'nodemailer';
import supabase from './db-client.js';

function isConfigured(val) {
  if (!val || typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('your-') || trimmed === 'smtp.example.com') return false;
  return true;
}

function normalizePhone(phone) {
  if (!phone) return '';
  return String(phone).replace(/[^\d]/g, '');
}

function buildAutoReplyContent({
  referenceId,
  sourceType,
  fullName,
  companyName,
  service,
  summaryText,
}) {
  const firstName = fullName.trim().split(/\s+/)[0] || fullName.trim();
  const isQuote = sourceType === 'quote';
  const typeLabel = isQuote ? 'Proposal & Quote Request' : 'Inquiry';

  const subject = `[${referenceId}] We received your ${typeLabel} — ORBIVEX TECHNOLOGIES`;

  const textBody = [
    `Dear ${firstName},`,
    '',
    `Thank you for contacting ORBIVEX TECHNOLOGIES regarding ${service}.`,
    `Your ${typeLabel.toLowerCase()} has been logged under Reference ID: ${referenceId}.`,
    '',
    'What happens next:',
    '1. A solutions architect or client advisor from our engineering team is reviewing your details.',
    '2. You will receive a tailored response within 1 business day (or sooner for urgent infrastructure/security requests).',
    '3. If you need immediate assistance, reply directly to this email or message our WhatsApp Desk.',
    '',
    `Summary on file${companyName ? ` (${companyName})` : ''}:`,
    `"${summaryText.slice(0, 260)}${summaryText.length > 260 ? '...' : ''}"`,
    '',
    'Warm regards,',
    'ORBIVEX TECHNOLOGIES Solutions Desk',
    'INNOVATE. DEVELOP. ELEVATE.',
    'Email: info@orbivex.co.ke | Web: www.orbivex.co.ke',
  ].join('\n');

  const htmlBody = `
    <div style="font-family:Inter,Arial,sans-serif;background:#F5F8FC;padding:28px;color:#0B1220;">
      <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:14px;overflow:hidden;border:1px solid #E2E8F0;">
        <div style="background:#0B1220;padding:24px 28px;color:#FFFFFF;">
          <div style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#22D3EE;font-weight:700;">
            ORBIVEX TECHNOLOGIES · AUTOMATED CONFIRMATION
          </div>
          <h1 style="margin:8px 0 0;font-size:22px;line-height:1.3;">
            We Have Received Your ${typeLabel}
          </h1>
        </div>
        <div style="padding:28px;">
          <p style="margin:0 0 14px;font-size:15px;">Dear <strong>${firstName}</strong>,</p>
          <p style="margin:0 0 16px;font-size:14px;line-height:1.65;color:#475569;">
            Thank you for reaching out to <strong>ORBIVEX TECHNOLOGIES</strong> regarding
            <strong style="color:#2563EB;">${service}</strong>. Your submission has been registered in our system and assigned to our advisory desk.
          </p>
          <div style="background:#F5F8FC;border:1px solid #CBD5E1;border-radius:10px;padding:14px 16px;margin:0 0 18px;">
            <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#64748B;">Reference Number</div>
            <div style="font-size:18px;font-weight:700;color:#0B1220;margin-top:2px;">${referenceId}</div>
          </div>
          <p style="margin:0 0 10px;font-size:13px;font-weight:700;color:#0B1220;">Next Steps:</p>
          <ul style="margin:0 0 18px;padding-left:18px;font-size:13px;line-height:1.7;color:#475569;">
            <li>Our specialists review your scope, timeline, and technical requirements.</li>
            <li>An ORBIVEX advisor responds with next steps within <strong>1 business day</strong>.</li>
            <li>You may reply directly to this email anytime with additional documents or questions.</li>
          </ul>
          <p style="margin:0;font-size:12px;color:#64748B;border-top:1px solid #E2E8F0;padding-top:16px;">
            <strong>ORBIVEX TECHNOLOGIES</strong> — <em>INNOVATE. DEVELOP. ELEVATE.</em><br/>
            Westlands Business District, Nairobi, Kenya · info@orbivex.co.ke
          </p>
        </div>
      </div>
    </div>
  `;

  const whatsappText = [
    `Hello ${firstName}, thank you for contacting ORBIVEX TECHNOLOGIES regarding *${service}*.`,
    `Reference ID: *${referenceId}*`,
    `Our engineering & advisory team has received your ${typeLabel.toLowerCase()} and will respond within 1 business day.`,
    `— ORBIVEX TECHNOLOGIES (Innovate. Develop. Elevate.)`,
  ].join('\n');

  return { subject, textBody, htmlBody, whatsappText };
}

async function sendSmtpEmail({ to, subject, text, html }) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = String(process.env.SMTP_SECURE || 'false').toLowerCase() === 'true';
  const fromName = process.env.SMTP_FROM_NAME || 'ORBIVEX TECHNOLOGIES';
  const fromEmail = process.env.SMTP_FROM_EMAIL || user || 'info@orbivex.co.ke';

  if (!isConfigured(host) || !isConfigured(user) || !isConfigured(pass)) {
    return {
      status: 'queued_unconfigured',
      detail: 'SMTP credentials not yet configured in environment; auto-reply logged in database.',
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    const info = await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to,
      subject,
      text,
      html,
    });

    return {
      status: 'sent',
      detail: info.messageId || 'SMTP email accepted',
    };
  } catch (err) {
    console.error('SMTP delivery error:', err);
    return {
      status: 'failed',
      detail: err.message || 'SMTP send failed',
    };
  }
}

async function sendWhatsAppMessage({ toPhone, bodyText }) {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const apiVersion = process.env.WHATSAPP_API_VERSION || 'v21.0';
  const recipient = normalizePhone(toPhone);

  if (!recipient) {
    return {
      status: 'skipped_no_phone',
      detail: 'No phone number provided by inquirer.',
    };
  }

  if (!isConfigured(phoneNumberId) || !isConfigured(accessToken)) {
    return {
      status: 'queued_unconfigured',
      detail: 'WhatsApp Cloud API credentials not yet configured in environment; message logged in database.',
    };
  }

  try {
    const endpoint = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: recipient,
        type: 'text',
        text: {
          preview_url: false,
          body: bodyText,
        },
      }),
    });

    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload?.error?.message || `WhatsApp API HTTP ${response.status}`);
    }

    return {
      status: 'sent',
      detail: payload?.messages?.[0]?.id || 'WhatsApp message dispatched',
    };
  } catch (err) {
    console.error('WhatsApp API delivery error:', err);
    return {
      status: 'failed',
      detail: err.message || 'WhatsApp API send failed',
    };
  }
}

/**
 * Automatically dispatches SMTP email auto-reply + WhatsApp Cloud API confirmation
 * (plus internal team alerts if configured) and records every dispatch in Supabase notification_logs.
 */
export async function dispatchAutoResponses({
  sourceType,
  sourceId,
  fullName,
  email,
  phone,
  companyName,
  service,
  summaryText,
}) {
  const prefix = sourceType === 'quote' ? 'ORBX-QTE' : 'ORBX-INQ';
  const referenceId = `${prefix}-${String(sourceId || Date.now()).padStart(4, '0')}`;

  const { subject, textBody, htmlBody, whatsappText } = buildAutoReplyContent({
    referenceId,
    sourceType,
    fullName,
    companyName,
    service,
    summaryText,
  });

  // 1. Send automated SMTP reply to the inquirer
  const emailResult = await sendSmtpEmail({
    to: email,
    subject,
    text: textBody,
    html: htmlBody,
  });

  // 2. Send automated WhatsApp confirmation to the inquirer (if phone supplied)
  const whatsappResult = await sendWhatsAppMessage({
    toPhone: phone,
    bodyText: whatsappText,
  });

  // 3. Optionally notify internal ORBIVEX desk via SMTP & WhatsApp when configured
  const notifyEmail = process.env.INQUIRY_NOTIFY_EMAIL;
  if (isConfigured(notifyEmail) && emailResult.status === 'sent') {
    await sendSmtpEmail({
      to: notifyEmail,
      subject: `[New ${sourceType.toUpperCase()} ${referenceId}] ${service} — ${fullName}`,
      text: `New ${sourceType} from ${fullName} (${email}, ${phone || 'no phone'})\nCompany: ${companyName || 'N/A'}\nService: ${service}\n\n${summaryText}`,
      html: `<p><strong>New ${sourceType} (${referenceId})</strong></p><p><strong>Name:</strong> ${fullName}<br/><strong>Email:</strong> ${email}<br/><strong>Phone:</strong> ${phone || 'N/A'}<br/><strong>Company:</strong> ${companyName || 'N/A'}<br/><strong>Service:</strong> ${service}</p><p>${summaryText}</p>`,
    });
  }

  const notifyWhatsApp = process.env.WHATSAPP_BUSINESS_NOTIFY_TO;
  if (isConfigured(notifyWhatsApp) && whatsappResult.status === 'sent') {
    await sendWhatsAppMessage({
      toPhone: notifyWhatsApp,
      bodyText: `New ORBIVEX ${sourceType} (${referenceId}) from ${fullName} (${email}) for ${service}.`,
    });
  }

  // 4. Persist audit logs in Supabase notification_logs table
  const logsToInsert = [
    {
      reference_id: referenceId,
      source_type: sourceType,
      source_id: sourceId || null,
      channel: 'smtp_email',
      recipient: email,
      subject,
      message_preview: textBody,
      delivery_status: emailResult.status,
      provider_response: emailResult.detail,
    },
  ];

  if (phone && phone.trim()) {
    logsToInsert.push({
      reference_id: referenceId,
      source_type: sourceType,
      source_id: sourceId || null,
      channel: 'whatsapp_api',
      recipient: normalizePhone(phone),
      subject: `WhatsApp Auto-Reply (${referenceId})`,
      message_preview: whatsappText,
      delivery_status: whatsappResult.status,
      provider_response: whatsappResult.detail,
    });
  }

  try {
    await supabase.from('notification_logs').insert(logsToInsert);
  } catch (logErr) {
    console.error('Failed to record notification_logs:', logErr);
  }

  return {
    reference_id: referenceId,
    email_status: emailResult.status,
    whatsapp_status: whatsappResult.status,
    reply_subject: subject,
    reply_preview: textBody,
    whatsapp_preview: whatsappText,
  };
}

/**
 * Allows an authenticated admin to send a direct follow-up reply via SMTP email
 * and/or WhatsApp Cloud API from the Admin Dashboard, logged in notification_logs.
 */
export async function sendAdminReply({
  sourceType,
  sourceId,
  recipientEmail,
  recipientPhone,
  subject,
  messageBody,
  sendEmail = true,
  sendWhatsApp = false,
}) {
  const referenceId = `ORBX-REP-${String(sourceId || Date.now()).padStart(4, '0')}`;
  const results = { email_status: 'skipped', whatsapp_status: 'skipped' };
  const logs = [];

  if (sendEmail && recipientEmail) {
    const html = `
      <div style="font-family:Inter,Arial,sans-serif;padding:20px;color:#0B1220;">
        <div style="max-width:600px;margin:0 auto;border:1px solid #E2E8F0;border-radius:12px;overflow:hidden;">
          <div style="background:#0B1220;padding:18px 24px;color:#FFFFFF;">
            <strong style="color:#22D3EE;font-size:11px;letter-spacing:0.18em;">ORBIVEX TECHNOLOGIES</strong>
            <h2 style="margin:6px 0 0;font-size:18px;">${subject}</h2>
          </div>
          <div style="padding:24px;font-size:14px;line-height:1.7;color:#334155;white-space:pre-line;">
            ${messageBody}
          </div>
        </div>
      </div>
    `;
    const emailRes = await sendSmtpEmail({
      to: recipientEmail,
      subject,
      text: messageBody,
      html,
    });
    results.email_status = emailRes.status;
    logs.push({
      reference_id: referenceId,
      source_type: sourceType || 'inquiry',
      source_id: sourceId ? Number(sourceId) : null,
      channel: 'smtp_email',
      recipient: recipientEmail,
      subject,
      message_preview: messageBody,
      delivery_status: emailRes.status,
      provider_response: emailRes.detail,
    });
  }

  if (sendWhatsApp && recipientPhone) {
    const waRes = await sendWhatsAppMessage({
      toPhone: recipientPhone,
      bodyText: messageBody,
    });
    results.whatsapp_status = waRes.status;
    logs.push({
      reference_id: referenceId,
      source_type: sourceType || 'inquiry',
      source_id: sourceId ? Number(sourceId) : null,
      channel: 'whatsapp_api',
      recipient: normalizePhone(recipientPhone),
      subject: `Admin WhatsApp Reply (${referenceId})`,
      message_preview: messageBody,
      delivery_status: waRes.status,
      provider_response: waRes.detail,
    });
  }

  if (logs.length > 0) {
    await supabase.from('notification_logs').insert(logs);
  }

  return { reference_id: referenceId, ...results };
}
