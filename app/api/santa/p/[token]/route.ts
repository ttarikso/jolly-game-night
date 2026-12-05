import { NextRequest, NextResponse } from "next/server";
import { answer, ask, markOpened, participantView, saveWishlist } from "@/lib/santa";
import { limited } from "@/lib/santa-auth";

type Ctx = { params: Promise<{ token: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
  const v = await participantView((await params).token);
  if (!v) return NextResponse.json({ error: "This link isn't valid. Ask your organizer to send it again." }, { status: 404 });
  return NextResponse.json(v);
}

export async function POST(req: NextRequest, { params }: Ctx) {
  const tok = (await params).token;
  if (limited(req, "p", 120)) return NextResponse.json({ error: "Slow down a little and try again." }, { status: 429 });
  const body = await req.json().catch(() => ({}));
  let ok = true;
  if (body.action === "open") await markOpened(tok);
  else if (body.action === "wishlist") ok = await saveWishlist(tok, body.wishlist);
  else if (body.action === "ask") ok = await ask(tok, body.text);
  else if (body.action === "answer") ok = await answer(tok, body.id, body.text);
  else ok = false;
  if (!ok) return NextResponse.json({ error: "That didn't work. Please try again." }, { status: 400 });
  const v = await participantView(tok);
  if (!v) return NextResponse.json({ error: "Link not found." }, { status: 404 });
  return NextResponse.json(v);
}
