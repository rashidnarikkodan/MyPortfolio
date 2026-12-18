import { ServiceUnavailableError, ValidationError } from "@/lib/errors/api-error";
import { isEmailConfigured, sendContactEmail } from "@/lib/services/email.service";
import type { ContactSubmissionInput } from "@/lib/validation/contact";

export interface ContactSubmissionResult {
  status: "sent" | "accepted";
  providerId?: string;
}

const URL_REGEX = /https?:\/\/\S+/gi;

export async function submitContactMessage(
  input: ContactSubmissionInput
): Promise<ContactSubmissionResult> {
  // Honeypot trap: silently accept so automated bots do not retry
  if (input.website && input.website.trim().length > 0) {
    return { status: "accepted" };
  }

  // Timing trap: reject unrealistically fast form fills (< 1200ms)
  if (typeof input.startedAt === "number") {
    const elapsedMs = Date.now() - input.startedAt;
    if (elapsedMs >= 0 && elapsedMs < 1200) {
      throw new ValidationError(
        "Submission detected as automated. Please review your message and submit again."
      );
    }
  }

  // Excessive URL heuristic
  const urlMatches = input.message.match(URL_REGEX);
  if (urlMatches && urlMatches.length >= 5) {
    throw new ValidationError(
      "Messages containing five or more links are blocked by spam protection."
    );
  }

  if (!isEmailConfigured()) {
    throw new ServiceUnavailableError(
      "Email delivery is not configured on this environment yet. Please email rashidnarikkodan20@gmail.com directly."
    );
  }

  const emailResult = await sendContactEmail(input);
  return { status: "sent", providerId: emailResult.providerId };
}
