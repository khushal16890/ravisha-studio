import nodemailer from 'nodemailer';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function sendEnquiryEmail(enquiry, enquiryId) {
  const toEmail = process.env.ENQUIRY_TO_EMAIL || 'lepri69gg82@gmail.com';
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure = process.env.SMTP_SECURE !== 'false';
  const smtpUser = process.env.SMTP_USER || '';
  const smtpPass = process.env.SMTP_PASS || '';

  if (!smtpUser || !smtpPass) {
    return {
      delivered: false,
      configured: false,
      error: 'SMTP_USER or SMTP_PASS is not configured.',
    };
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const subject = `New Ravisha Studios Enquiry (#${enquiryId}) — ${enquiry.businessName}`;

  const textBody = [
    `New Project Enquiry (#${enquiryId})`,
    `Name: ${enquiry.name}`,
    `Business Name: ${enquiry.businessName}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    `Service Required: ${enquiry.service}`,
    `Estimated Budget: ${enquiry.budget}`,
    '',
    'Project Description:',
    enquiry.description,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #2A1B17; border: 1px solid #D8C4A5; border-radius: 8px; overflow: hidden;">
      <div style="background: #2A1B17; color: #F7F1E8; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 20px; color: #D8C4A5;">RAVISHA STUDIOS — New Project Enquiry</h2>
        <p style="margin: 6px 0 0; font-size: 13px; color: #CFC2B2;">Database Reference #${escapeHtml(enquiryId)}</p>
      </div>
      <div style="padding: 24px; background: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; font-weight: bold; width: 160px;">Name:</td><td>${escapeHtml(enquiry.name)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Business Name:</td><td>${escapeHtml(enquiry.businessName)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Email:</td><td><a href="mailto:${escapeHtml(enquiry.email)}">${escapeHtml(enquiry.email)}</a></td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Phone / WhatsApp:</td><td>${escapeHtml(enquiry.phone)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Service Required:</td><td>${escapeHtml(enquiry.service)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Estimated Budget:</td><td>${escapeHtml(enquiry.budget)}</td></tr>
        </table>
        <div style="margin-top: 18px; padding: 14px; background: #F7F1E8; border-left: 3px solid #D8C4A5;">
          <strong style="display: block; margin-bottom: 6px;">Project Description:</strong>
          <p style="margin: 0; white-space: pre-wrap; line-height: 1.5;">${escapeHtml(enquiry.description)}</p>
        </div>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"Ravisha Studios Website" <${smtpUser}>`,
      to: toEmail,
      replyTo: enquiry.email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return { delivered: true, configured: true };
  } catch (err) {
    return {
      delivered: false,
      configured: true,
      error: err instanceof Error ? err.message : 'Unknown SMTP delivery error',
    };
  }
}
