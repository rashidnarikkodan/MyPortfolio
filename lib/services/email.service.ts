import { Resend } from "resend";
import { siteConfig } from "@/config/site";
import type { ContactSubmissionInput } from "@/lib/validation/contact";

export function isEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.RESEND_API_KEY.trim().length > 0);
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendContactEmail(
  payload: ContactSubmissionInput
): Promise<{ providerId: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured.");
  }

  const resend = new Resend(apiKey);
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";

  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessage = escapeHtml(payload.message).replaceAll("\n", "<br />");

  const { data, error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: payload.email,
    subject: `[Portfolio] ${payload.subject}`,
    text: [
      `New message from ${payload.name} (${payload.email})`,
      `Subject: ${payload.subject}`,
      "",
      payload.message,
    ].join("\n"),
    html: `
      <div style="font-family: ui-sans-serif, system-ui, sans-serif; max-width: 600px; margin: 0 auto; background: #0b0c10; color: #f4f5f7; border: 1px solid #222633; padding: 24px; border-radius: 8px;">
        <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #3b82f6; margin: 0 0 12px;">
          Portfolio Contact Submission
        </p>
        <h2 style="margin: 0 0 16px; font-size: 18px; color: #ffffff;">${safeSubject}</h2>
        <p style="margin: 0 0 6px; font-size: 14px; color: #a1a7b3;"><strong>From:</strong> ${safeName} &lt;${safeEmail}&gt;</p>
        <hr style="border: none; border-top: 1px solid #222633; margin: 16px 0;" />
        <div style="font-size: 14px; line-height: 1.65; color: #e5e7eb;">${safeMessage}</div>
      </div>
    `,
  });

  if (error || !data?.id) {
    throw new Error(error?.message || "Failed to dispatch email via Resend.");
  }

  return { providerId: data.id };
}
