import { NextResponse } from "next/server";
import { z } from "zod";
import { contactSchema, type ContactApiResponse } from "@/lib/contact-schema";
import { MailConfigError, sendContactEmails } from "@/lib/mailer";
import { getClientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 20_000;

function reply(body: ContactApiResponse, status: number, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers });
}

/** Rejects cross-site submissions when the browser tells us where it came from. */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // non-browser clients; still validated & rate limited
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return reply({ ok: false, error: "Cross-origin requests are not allowed." }, 403);
  }

  const limit = rateLimit(`contact:${getClientIp(request.headers)}`);
  if (!limit.ok) {
    return reply(
      { ok: false, error: "Too many messages in a short time. Please try again in a few minutes." },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  let payload: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return reply({ ok: false, error: "Your message is too large." }, 413);
    }
    payload = JSON.parse(raw);
  } catch {
    return reply({ ok: false, error: "Invalid request." }, 400);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return reply(
      {
        ok: false,
        error: "Please check the highlighted fields.",
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      },
      422,
    );
  }

  // Honeypot filled → almost certainly a bot. Pretend it worked, send nothing.
  if (parsed.data.website) {
    return reply({ ok: true }, 200);
  }

  try {
    await sendContactEmails(parsed.data);
    return reply({ ok: true }, 200);
  } catch (error) {
    if (error instanceof MailConfigError) {
      console.error("[contact]", error.message);
    } else {
      console.error("[contact] Failed to send enquiry:", error);
    }
    return reply(
      { ok: false, error: "Sorry, your message couldn't be sent right now. Please email or WhatsApp me instead." },
      500,
    );
  }
}
