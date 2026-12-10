import "server-only";
import nodemailer from "nodemailer";

export type EnquiryMail = {
  name: string;
  phone: string;
  topic: string;
  email: string;
  company: string;
  message: string;
};

/** "sent" when the email went out, "skipped" when no mail settings are configured. */
export type MailResult = "sent" | "skipped";

/**
 * Emails a website enquiry to the SuperLink inbox.
 *
 * Tries Resend first (RESEND_API_KEY), then SMTP (SMTP_USER + SMTP_PASS, Gmail
 * by default). The recipient is ENQUIRY_TO_EMAIL, or the company email from
 * the admin panel. Throws when a configured provider rejects the message.
 */
export async function sendEnquiryMail(data: EnquiryMail, fallbackTo: string): Promise<MailResult> {
  const to = process.env.ENQUIRY_TO_EMAIL || fallbackTo;
  const subject = `New website enquiry: ${data.name} (${data.topic})`;
  const text = [
    "New enquiry from the SuperLink website",
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email || "-"}`,
    `Company: ${data.company || "-"}`,
    `Interested in: ${data.topic}`,
    "",
    "Message:",
    data.message || "-",
  ].join("\n");
  const replyTo = data.email || undefined;

  const resendKey = process.env.RESEND_API_KEY;
  const resendFrom = process.env.ENQUIRY_FROM_EMAIL;
  if (resendKey && resendFrom) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: resendFrom, to: [to], reply_to: replyTo, subject, text }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      throw new Error(`Resend rejected the message (${response.status}). ${detail.slice(0, 200)}`);
    }
    return "sent";
  }

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (user && pass) {
    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = Number(process.env.SMTP_PORT || 465);
    const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      // Google shows app passwords with spaces; they are not part of the password.
      auth: { user, pass: host.includes("gmail.com") ? pass.replace(/\s+/g, "") : pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
    await transporter.sendMail({
      from: process.env.ENQUIRY_FROM_EMAIL || `SuperLink Website <${user}>`,
      to,
      replyTo,
      subject,
      text,
    });
    return "sent";
  }

  return "skipped";
}
