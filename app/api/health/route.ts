import { connection, NextResponse } from "next/server";
import { isEmailConfigured } from "@/lib/services/email.service";

export async function GET() {
  await connection();

  return NextResponse.json({
    ok: true,
    service: "rashid-portfolio",
    timestamp: new Date().toISOString(),
    capabilities: {
      emailConfigured: isEmailConfigured(),
    },
  });
}
