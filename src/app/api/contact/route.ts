import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validations/contact";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_KEYS = 5000;

/**
 * Best-effort in-memory rate limiter (sliding window, per IP).
 * On serverless platforms each instance keeps its own map, which is enough
 * to stop casual form spam; a shared store (e.g. Upstash) can replace it
 * later without touching the client.
 */
type RateEntry = { hits: number[] };
const rateStore = new Map<string, RateEntry>();

function pruneRateStore(now: number) {
  if (rateStore.size <= RATE_LIMIT_MAX_KEYS) {
    return;
  }

  for (const [key, entry] of rateStore) {
    const fresh = entry.hits.filter((time) => now - time < RATE_LIMIT_WINDOW_MS);
    if (fresh.length === 0) {
      rateStore.delete(key);
    } else {
      entry.hits = fresh;
    }
  }
}

function checkRateLimit(ip: string) {
  const now = Date.now();
  pruneRateStore(now);

  const entry = rateStore.get(ip) ?? { hits: [] };
  entry.hits = entry.hits.filter((time) => now - time < RATE_LIMIT_WINDOW_MS);

  if (entry.hits.length >= RATE_LIMIT_MAX) {
    const oldest = entry.hits[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    rateStore.set(ip, entry);
    return { allowed: false as const, retryAfterSeconds };
  }

  entry.hits.push(now);
  rateStore.set(ip, entry);
  return { allowed: true as const };
}

function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) {
      return first;
    }
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function json(body: unknown, status: number, headers?: Record<string, string>) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const SUCCESS_MESSAGE = "Thanks — your message has been sent.";

type Submission = { name: string; email: string; subject: string; message: string };

async function deliverWithResend(
  submission: Submission,
  apiKey: string,
  toEmail: string,
  fromEmail: string,
) {
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: submission.email,
    subject: `Portfolio enquiry — ${submission.subject}`,
    text: [
      `New message from the DevZiaul portfolio contact form`,
      ``,
      `Name: ${submission.name}`,
      `Email: ${submission.email}`,
      `Subject: ${submission.subject}`,
      ``,
      submission.message,
    ].join("\n"),
    html: `
      <div style="font-family:Inter,Arial,sans-serif;line-height:1.6;color:#121214">
        <h2 style="margin:0 0 16px;font-size:18px">New portfolio enquiry</h2>
        <p style="margin:0 0 4px"><strong>Name:</strong> ${escapeHtml(submission.name)}</p>
        <p style="margin:0 0 4px"><strong>Email:</strong> ${escapeHtml(submission.email)}</p>
        <p style="margin:0 0 16px"><strong>Subject:</strong> ${escapeHtml(submission.subject)}</p>
        <div style="padding:16px;border-radius:12px;background:#f4f4fb;white-space:pre-wrap">${escapeHtml(submission.message)}</div>
      </div>
    `,
  });

  if (error) {
    throw new Error(
      typeof error === "object" && error && "message" in error
        ? String(error.message)
        : "Resend rejected the message",
    );
  }
}

async function deliverWithFormspree(submission: Submission, formId: string) {
  const response = await fetch(`https://formspree.io/f/${encodeURIComponent(formId)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: submission.name,
      email: submission.email,
      subject: submission.subject,
      message: submission.message,
      _subject: `Portfolio enquiry — ${submission.subject}`,
      _replyto: submission.email,
    }),
    signal: AbortSignal.timeout(12_000),
  });

  if (!response.ok) {
    let detail = "";
    try {
      const data = (await response.json()) as { error?: string; errors?: { message?: string }[] };
      detail = data.error ?? data.errors?.[0]?.message ?? "";
    } catch {
      // Ignore unparsable error bodies.
    }
    throw new Error(`Formspree responded with ${response.status}${detail ? `: ${detail}` : ""}`);
  }
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return json(
      {
        ok: false,
        error: "Too many messages sent from this connection. Please wait a few minutes and try again.",
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request. Please try again." }, 400);
  }

  if (!raw || typeof raw !== "object") {
    return json({ ok: false, error: "Invalid request. Please try again." }, 400);
  }

  // Honeypot: silently accept so bots do not learn they were caught.
  const honeypot = (raw as Record<string, unknown>).company;
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    return json({ ok: true, message: SUCCESS_MESSAGE }, 200);
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (
        typeof field === "string" &&
        (field === "name" || field === "email" || field === "subject" || field === "message") &&
        !fieldErrors[field]
      ) {
        fieldErrors[field] = issue.message;
      }
    }

    return json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      422,
    );
  }

  const submission = parsed.data;
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "DevZiaul Portfolio <onboarding@resend.dev>";
  const formspreeId = process.env.FORMSPREE_FORM_ID?.trim();

  const errors: string[] = [];

  if (resendKey && toEmail) {
    try {
      await deliverWithResend(submission, resendKey, toEmail, fromEmail);
      return json({ ok: true, message: SUCCESS_MESSAGE }, 200);
    } catch (error) {
      errors.push(`resend: ${error instanceof Error ? error.message : "unknown error"}`);
    }
  }

  if (formspreeId) {
    try {
      await deliverWithFormspree(submission, formspreeId);
      return json({ ok: true, message: SUCCESS_MESSAGE }, 200);
    } catch (error) {
      errors.push(`formspree: ${error instanceof Error ? error.message : "unknown error"}`);
    }
  }

  if (errors.length > 0) {
    console.error("[contact] message delivery failed:", errors.join(" | "));
    return json(
      {
        ok: false,
        error:
          "Your message couldn't be delivered right now. Please try again in a minute — if it keeps failing, reach out through one of the social links.",
      },
      502,
    );
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[contact] development mode — no email provider configured. Message:", {
      name: submission.name,
      email: submission.email,
      subject: submission.subject,
      message: submission.message,
    });
    return json({ ok: true, message: SUCCESS_MESSAGE }, 200);
  }

  console.error("[contact] no email provider configured (set RESEND_API_KEY + CONTACT_TO_EMAIL, or FORMSPREE_FORM_ID).");
  return json(
    {
      ok: false,
      error:
        "The contact form isn't fully configured yet. Please try again later or reach out through one of the social links.",
    },
    503,
  );
}
