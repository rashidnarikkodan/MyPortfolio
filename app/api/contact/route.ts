import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { handleApiError, ValidationError } from "@/lib/errors/api-error";
import { enforceRateLimit } from "@/lib/security/rate-limit";
import { submitContactMessage } from "@/lib/services/contact.service";
import { contactSubmissionSchema } from "@/lib/validation/contact";

export async function POST(request: NextRequest) {
  try {
    enforceRateLimit(request, {
      namespace: "contact",
      limit: 5,
      windowMs: 15 * 60 * 1000,
    });

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      throw new ValidationError("Invalid JSON request body.");
    }

    const parsed = contactSubmissionSchema.safeParse(rawBody);
    if (!parsed.success) {
      const flattened = z.flattenError(parsed.error);
      return NextResponse.json(
        {
          ok: false,
          code: "VALIDATION_ERROR",
          error: "Please check the highlighted fields and try again.",
          fieldErrors: flattened.fieldErrors,
        },
        { status: 400 }
      );
    }

    const result = await submitContactMessage(parsed.data);

    return NextResponse.json(
      {
        ok: true,
        status: result.status,
        providerId: result.providerId,
        message:
          result.status === "sent"
            ? "Message delivered. Thank you for reaching out."
            : "Message received.",
      },
      { status: 201 }
    );
  } catch (error) {
    return handleApiError(error);
  }
}
