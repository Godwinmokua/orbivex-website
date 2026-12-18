/**
 * Orbivex Technologies – Company Notification Email Template
 * Returns { subject, html, text } for the internal inquiry notification.
 */

function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
  });
}

function render(data) {
  const {
    name, company, email, phone, subject, service,
    budget, message, submitted_at
  } = data;

  const safe = {
    name: escapeHtml(name),
    company: escapeHtml(company),
    email: escapeHtml(email),
    phone: escapeHtml(phone),
    subject: escapeHtml(subject),
    service: escapeHtml(service),
    budget: escapeHtml(budget),
    message: escapeHtml(message),
    submitted_at: escapeHtml(submitted_at)
  };

  const subjectLine = `[New Inquiry] ${subject} - ${service}`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>New Inquiry Notification</title></head>
<body style="margin:0;padding:24px;background:#f1f6fd;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
  <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:10px;overflow:hidden;border:1px solid #e2e8f0;">
    <div style="background:#06152E;color:#ffffff;padding:22px 28px;">
      <h2 style="margin:0;font-size:20px;">New Inquiry Notification – Orbivex Technologies</h2>
    </div>
    <div style="padding:26px 28px;">
      <p style="margin-top:0;">A new inquiry has been submitted through the Orbivex Technologies website.</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:8px 0;font-weight:bold;width:170px;">Customer Name:</td><td>${safe.name}</td></tr>
        <tr><td style="padding:8px 0;font-weight:bold;">Customer Email:</td><td>${safe.email}</td></tr>
        <tr><td style="padding:8px 0;font-weight:bold;">Phone Number:</td><td>${safe.phone}</td></tr>
        <tr><td style="padding:8px 0;font-weight:bold;">Company Name:</td><td>${safe.company}</td></tr>
        <tr><td style="padding:8px 0;font-weight:bold;">Requested Service:</td><td>${safe.service}</td></tr>
        <tr><td style="padding:8px 0;font-weight:bold;">Project Budget:</td><td>${safe.budget}</td></tr>
        <tr><td style="padding:8px 0;font-weight:bold;">Subject:</td><td>${safe.subject}</td></tr>
        <tr><td style="padding:8px 0;font-weight:bold;">Submitted At:</td><td>${safe.submitted_at}</td></tr>
      </table>
      <div style="margin-top:18px;padding:16px;background:#f1f6fd;border-left:4px solid #1264F4;">
        <strong>Complete Message:</strong>
        <p style="margin-top:8px;white-space:pre-line;">${safe.message}</p>
      </div>
    </div>
  </div>
</body>
</html>`;

  const text =
`New Inquiry Notification – Orbivex Technologies
----------------------------------------------

Customer Name:     ${name}
Customer Email:    ${email}
Phone Number:      ${phone}
Company Name:      ${company}
Requested Service: ${service}
Project Budget:    ${budget}
Subject:           ${subject}
Submitted At:      ${submitted_at}

Complete Message:
${message}
`;

  return { subject: subjectLine, html, text };
}

module.exports = { render };