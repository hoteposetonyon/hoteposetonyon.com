import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
const endpoint = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publicKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export async function GET() {
  if (!endpoint || !publicKey) return NextResponse.json({ reviews: [] }, { status: 503 });
  const response = await fetch(`${endpoint}/rest/v1/portfolio_reviews?select=id,name,rating,message,created_at&status=eq.approved&order=created_at.desc&limit=30`, {
    headers: { apikey: publicKey, Authorization: `Bearer ${publicKey}` }, cache: "no-store",
  });
  if (!response.ok) return NextResponse.json({ error: "Reviews are temporarily unavailable." }, { status: 502 });
  return NextResponse.json({ reviews: await response.json() });
}

export async function POST(request: NextRequest) {
  if (!endpoint || !publicKey) return NextResponse.json({ error: "Review submissions are temporarily unavailable." }, { status: 503 });
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const rating = Number(body?.rating);
  if (name.length < 2 || name.length > 70 || message.length < 8 || message.length > 1200 || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Please provide a name, a review of 8–1,200 characters and a rating from 1 to 5." }, { status: 400 });
  }
  const response = await fetch(`${endpoint}/rest/v1/portfolio_reviews`, {
    method: "POST", headers: { apikey: publicKey, Authorization: `Bearer ${publicKey}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ name, rating, message, status: "pending" }),
  });
  if (!response.ok) return NextResponse.json({ error: "We couldn't save your review. Please try again." }, { status: 502 });
  return NextResponse.json({ ok: true }, { status: 201 });
}
