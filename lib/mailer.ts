import nodemailer from "nodemailer";
import { site } from "@/content/site";
import type { ContactFormData } from "@/lib/contact-schema";
import { whatsappLink } from "@/lib/utils";

export class MailConfigError extends Error {
  constructor(missing: string[]) {
    super(`Missing email environment variables: ${missing.join(", ")}`);
    this.name = "MailConfigError";
  }
}

interface MailConfig {
  host: string;
  port: number;
  user: string;
  pass: string;
  to: string;
  from: string;
}

function getMailConfig(): MailConfig {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, SMTP_FROM } = process.env;
  const required = { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO };
  const missing = Object.entries(required)
    .filter(([, value]) => !value)
    .map(([key]) => key);
  if (missing.length > 0) throw new MailConfigError(missing);

  const port = Number(SMTP_PORT);
  if (!Number.isInteger(port) || port <= 0) throw new MailConfigError(["SMTP_PORT (must be a number)"]);

  return {
    host: SMTP_HOST!,
    port,
    user: SMTP_USER!,
    pass: SMTP_PASS!,
    to: CONTACT_TO!,
    from: SMTP_FROM || `"${site.person.name}" <${SMTP_USER}>`,
  };
}

/**
 * Sends the enquiry to the site owner, then an auto-reply to the client.
 * The auto-reply is best-effort: if it fails, the enquiry still counts as sent.
 */
export async function sendContactEmails(data: ContactFormData): Promise<void> {
  const config = getMailConfig();
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465, // 465 = implicit TLS; 587/25 upgrade via STARTTLS
    auth: { user: config.user, pass: config.pass },
  });

  await transporter.sendMail({
    from: config.from,
    to: config.to,
    replyTo: { name: data.name, address: data.email },
    subject: `New enquiry: ${data.projectType} — ${data.name}`,
    text: ownerText(data),
    html: ownerHtml(data),
  });

  try {
    await transporter.sendMail({
      from: config.from,
      to: { name: data.name, address: data.email },
      replyTo: config.to,
      subject: `Thanks, ${firstName(data.name)} — I've received your message`,
      text: autoReplyText(data),
      html: autoReplyHtml(data),
    });
  } catch (error) {
    console.error("[contact] Auto-reply failed (enquiry was delivered):", error);
  }
}

/* --------------------------------- Templates -------------------------------- */

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function firstName(fullName: string): string {
  return fullName.trim().split(/\s+/)[0] ?? fullName;
}

function details(data: ContactFormData): Array<[string, string]> {
  return [
    ["Name", data.name],
    ["Email", data.email],
    ["WhatsApp", data.whatsapp || "—"],
    ["Project type", data.projectType],
    ["Budget", data.budget],
  ];
}

function layout(title: string, body: string): string {
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f5f5f7;font-family:-apple-system,Inter,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#1d1d1f;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;">
      <tr><td style="background:#1d1d1f;padding:20px 28px;color:#ffffff;font-size:18px;font-weight:700;">${escapeHtml(title)}</td></tr>
      <tr><td style="padding:28px;font-size:15px;line-height:1.6;">${body}</td></tr>
    </table>
  </body>
</html>`;
}

function detailsTable(data: ContactFormData): string {
  const rows = details(data)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#6e6e73;white-space:nowrap;vertical-align:top;">${label}</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 20px;">${rows}</table>`;
}

function messageBlock(message: string): string {
  return `<div style="padding:16px;background:#f5f5f7;border-left:3px solid #0071e3;border-radius:6px;white-space:pre-wrap;">${escapeHtml(message)}</div>`;
}

function ownerText(data: ContactFormData): string {
  return [
    "New enquiry from your website",
    "",
    ...details(data).map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    data.message,
    "",
    "Reply to this email to answer the client directly.",
  ].join("\n");
}

function ownerHtml(data: ContactFormData): string {
  return layout(
    "New enquiry from your website",
    `${detailsTable(data)}
     <p style="margin:0 0 8px;color:#6e6e73;">Message</p>
     ${messageBlock(data.message)}
     <p style="margin:20px 0 0;color:#6e6e73;font-size:13px;">Reply to this email to answer ${escapeHtml(firstName(data.name))} directly.</p>`,
  );
}

function autoReplyText(data: ContactFormData): string {
  const { contactDetails, person } = site;
  return [
    `Hi ${firstName(data.name)},`,
    "",
    `Thanks for getting in touch about your ${data.projectType.toLowerCase()} project. I've received your message and ${contactDetails.responseTime.charAt(0).toLowerCase()}${contactDetails.responseTime.slice(1)}`,
    "",
    "Here's a copy of what you sent:",
    "",
    ...details(data).map(([label, value]) => `${label}: ${value}`),
    "",
    data.message,
    "",
    `Need a faster answer? Message me on WhatsApp: ${whatsappLink()}`,
    "",
    "Best regards,",
    `${person.name}`,
    `${person.role}`,
  ].join("\n");
}

function autoReplyHtml(data: ContactFormData): string {
  const { contactDetails, person } = site;
  return layout(
    "Thanks — your message is in!",
    `<p style="margin:0 0 16px;">Hi ${escapeHtml(firstName(data.name))},</p>
     <p style="margin:0 0 16px;">Thanks for getting in touch about your <strong>${escapeHtml(data.projectType.toLowerCase())}</strong> project. I've received your message and ${escapeHtml(contactDetails.responseTime.charAt(0).toLowerCase() + contactDetails.responseTime.slice(1))}</p>
     <p style="margin:0 0 12px;color:#6e6e73;">Here's a copy of what you sent:</p>
     ${detailsTable(data)}
     ${messageBlock(data.message)}
     <p style="margin:24px 0 0;">Need a faster answer? <a href="${whatsappLink()}" style="color:#0066cc;font-weight:600;">Message me on WhatsApp</a>.</p>
     <p style="margin:24px 0 0;">Best regards,<br /><strong>${escapeHtml(person.name)}</strong><br /><span style="color:#6e6e73;">${escapeHtml(person.role)}</span></p>`,
  );
}
