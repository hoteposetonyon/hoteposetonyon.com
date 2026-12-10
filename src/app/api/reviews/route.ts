import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const supabaseUrl = process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const configured = Boolean(supabaseUrl && serviceKey);
const MAX_BODY_BYTES = 8_192;

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function GET() {
  if (!configured) {
    return jsonError("Reviews are temporarily unavailable because the review database is not configured.", 503);
  }
  try {
    const response = await fetch(
      `${supabaseUrl}/rest/v1/portfolio_reviews?select=id,name,rating,message,created_at&status=eq.approved&order=created_at.desc&limit=30`,
      {
        headers: { apikey: serviceKey!, Authorization: `Bearer ${serviceKey}` },
        cache: "no-store",
      },
    );
    if (!response.ok) return jsonError("Reviews are temporarily unavailable.", 502);
    return NextResponse.json(await response.json(), {
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch {
    return jsonError("Reviews are temporarily unavailable.", 502);
  }
}

export async function POST(request: Request) {
  if (!configured) return jsonError("The review service is not configured yet. Please try again later.", 503);

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonError("Send your review as JSON.", 415);
  }

  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > MAX_BODY_BYTES) return jsonError("Your review is too large.", 413);

  try {
    const body = await request.json() as {
      name?: unknown;
      rating?: unknown;
      message?: unknown;
      website?: unknown;
    };

    // Honeypot field for low-effort bots.
    if (typeof body.website === "string" && body.website.trim()) {
      return NextResponse.json({ message: "Thank you for your feedback." }, { status: 201 });
    }

    const name = typeof body.name === "string" ? body.name.trim().replace(/\\s+/g, " ") : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const rating = Number(body.rating);

    if (
      name.length < 2 ||
      name.length > 70 ||
      message.length < 8 ||
      message.length > 1200 ||
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 5
    ) {
      return jsonError("Please provide a name, a 1–5 star rating and a review between 8 and 1,200 characters.", 400);
    }

    const response = await fetch(`${supabaseUrl}/rest/v1/portfolio_reviews`, {
      method: "POST",
      headers: {
        apikey: serviceKey!,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ name, rating, message, status: "pending" }),
      cache: "no-store",
    });

    if (!response.ok) return jsonError("Your review could not be saved. Please try again later.", 502);
    return NextResponse.json(
      { message: "Thank you. Your review has been submitted and will appear after moderation." },
      { status: 201 },
    );
  } catch {
    return jsonError("Please check your details and try again.", 400);
  }
}
