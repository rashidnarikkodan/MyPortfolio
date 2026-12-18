import { NextResponse } from "next/server";

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(
    message: string,
    statusCode = 500,
    code = "INTERNAL_ERROR",
    details?: unknown
  ) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

export class ValidationError extends AppError {
  constructor(message: string, details?: unknown) {
    super(message, 400, "VALIDATION_ERROR", details);
  }
}

export class RateLimitError extends AppError {
  public readonly retryAfterSeconds: number;

  constructor(retryAfterSeconds: number) {
    super(
      "Too many requests. Please wait a moment before trying again.",
      429,
      "RATE_LIMIT_EXCEEDED"
    );
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

export class ServiceUnavailableError extends AppError {
  constructor(message: string) {
    super(message, 503, "SERVICE_UNAVAILABLE");
  }
}

export function handleApiError(error: unknown): NextResponse {
  if (error instanceof RateLimitError) {
    return NextResponse.json(
      {
        ok: false,
        code: error.code,
        error: error.message,
      },
      {
        status: error.statusCode,
        headers: {
          "Retry-After": String(error.retryAfterSeconds),
        },
      }
    );
  }

  if (error instanceof AppError) {
    return NextResponse.json(
      {
        ok: false,
        code: error.code,
        error: error.message,
        ...(error.details ? { details: error.details } : {}),
      },
      { status: error.statusCode }
    );
  }

  console.error("[API_UNHANDLED_ERROR]", error);

  return NextResponse.json(
    {
      ok: false,
      code: "INTERNAL_ERROR",
      error: "An unexpected server error occurred. Please try again later.",
    },
    { status: 500 }
  );
}
