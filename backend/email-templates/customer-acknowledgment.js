/**
 * Orbivex Technologies – Customer Acknowledgment Email Template
 * Returns { subject, html, text } for the customer receipt email.
 */

function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
  });
}

function render(data) {
  const { name, service } = data;
  const safeName = escapeHtml(name);
  const safeService = escapeHtml(service);

  const subjectLine = 'We Have Received Your Inquiry - Orbivex Technologies';

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Inquiry Acknowledgment</title></head>
<body style="margin:0;padding:24px;background:#f1f6fd;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:10px;overflow:hidden;border:1px solid #e2e8f0;">
    <div style="background:#06152E;color:#ffffff;padding:24px 28px;">
      <h1 style="margin:0;font-size:22px;letter-spacing:0.04em;">ORBIVEX <span style="color:#3b82f6;">TECHNOLOGIES</span></h1>
      <p style="margin:6px 0 0;font-size:12px;letter-spacing:2px;color:#94a3b8;">INNOVATE. DEVELOP. ELEVATE.</p>
    </div>
    <div style="padding:28px;font-size:15px;line-height:1.6;">
      <p>Hello ${safeName},</p>
      <p>Thank you for contacting Orbivex Technologies.</p>
      <p>We have successfully received your inquiry regarding <strong>${safeService}</strong>.</p>
      <p>Our team appreciates your interest in working with us. We will review your request and get back to you as soon as possible.</p>
      <p>If you need further assistance, you can reach us through <strong>+254747691046</strong> or <a href="mailto:support@orbivextechnologies.co.ke" style="color:#1264F4;">support@orbivextechnologies.co.ke</a>.</p>
      <p>Thank you for choosing Orbivex Technologies.</p>
      <p style="margin-bottom:0;"><strong>Innovate. Develop. Elevate.</strong><br>
      Orbivex Technologies<br>
      <a href="https://orbivextechnologies.co.ke" style="color:#1264F4;">https://orbivextechnologies.co.ke</a></p>
    </div>
  </div>
</body>
</html>`;

  const text =
`Hello ${name},

Thank you for contacting Orbivex Technologies.

We have successfully received your inquiry regarding ${service}.

Our team appreciates your interest in working with us. We will review your request and get back to you as soon as possible.

If you need further assistance, you can reach us through +254747691046 or support@orbivextechnologies.co.ke.

Thank you for choosing Orbivex Technologies.

Innovate. Develop. Elevate.

Orbivex Technologies
https://orbivextechnologies.co.ke
`;

  return { subject: subjectLine, html, text };
}

module.exports = { render };