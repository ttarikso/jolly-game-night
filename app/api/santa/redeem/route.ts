import { NextRequest, NextResponse } from "next/server";
import { redeem } from "@/lib/store";
import { limited } from "@/lib/santa-auth";

export async function POST(req: NextRequest) {
  if (limited(req, "redeem", 20)) return NextResponse.json({ error: "Too many attempts. Please wait a few minutes." }, { status: 429 });
  const body = await req.json().catch(() => ({}));
  const r = await redeem(body.orderId, body.email, "santa");
  if (!r.ok) return NextResponse.json({ error: r.error }, { status: 400 });
  return NextResponse.json(r);
}
