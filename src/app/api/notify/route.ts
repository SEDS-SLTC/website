import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipBuckets = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string, now: number): {
  limited: boolean;
  retryAfterSeconds: number;
} {
  // Prune expired buckets opportunistically
  for (const [key, timestamps] of ipBuckets) {
    const active = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (active.length === 0) {
      ipBuckets.delete(key);
    } else {
      ipBuckets.set(key, active);
    }
  }

  const recent = ipBuckets.get(ip) ?? [];
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? now;
    const retryAfterMs = Math.max(1000, RATE_LIMIT_WINDOW_MS - (now - oldest));
    return {
      limited: true,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
    };
  }

  recent.push(now);
  ipBuckets.set(ip, recent);
  return { limited: false, retryAfterSeconds: 0 };
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (typeof payload !== "object" || payload === null) {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const { email, website } = payload as { email?: unknown; website?: unknown };

  // Honeypot: silently succeed without storing automated submissions
  if (typeof website === "string" && website.trim().length > 0) {
    return NextResponse.json(
      { status: "ok", message: "You are on the launch list." },
      { status: 200 }
    );
  }

  if (typeof email !== "string") {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (
    normalizedEmail.length === 0 ||
    normalizedEmail.length > MAX_EMAIL_LENGTH ||
    !EMAIL_PATTERN.test(normalizedEmail)
  ) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  const rateCheck = checkRateLimit(ip, Date.now());
  if (rateCheck.limited) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateCheck.retryAfterSeconds),
        },
      }
    );
  }

  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!supabaseUrl || !serviceRoleKey) {
    console.error("[api/notify] Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
    return NextResponse.json(
      { error: "Unable to save your email right now. Please try again shortly." },
      { status: 500 }
    );
  }

  try {
    const endpoint = `${supabaseUrl.replace(/\/$/, "")}/rest/v1/waitlist_subscribers`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ email: normalizedEmail }),
      cache: "no-store",
    });

    if (response.status === 201) {
      return NextResponse.json(
        {
          status: "created",
          message: "You are on the launch list. We will notify you when we go live.",
        },
        { status: 201 }
      );
    }

    if (response.status === 409) {
      return NextResponse.json(
        {
          status: "already_subscribed",
          message: "You are already on the SEDS SLTC launch list.",
        },
        { status: 200 }
      );
    }

    const bodyText = await response.text();
    if (bodyText.includes('"23505"')) {
      return NextResponse.json(
        {
          status: "already_subscribed",
          message: "You are already on the SEDS SLTC launch list.",
        },
        { status: 200 }
      );
    }

    console.error("[api/notify] Supabase insert failed with status:", response.status);
    return NextResponse.json(
      { error: "Unable to save your email right now. Please try again shortly." },
      { status: 500 }
    );
  } catch (err) {
    console.error("[api/notify] Unexpected error:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json(
      { error: "Unable to save your email right now. Please try again shortly." },
      { status: 500 }
    );
  }
}

