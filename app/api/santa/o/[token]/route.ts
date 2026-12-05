import { NextRequest, NextResponse } from "next/server";
import { cleanInput, organizerView, redraw, updateDetails } from "@/lib/santa";

type Ctx = { params: Promise<{ token: string }> };

export async function GET(_req: NextRequest, { params }: Ctx) {
  const v = await organizerView((await params).token);
  if (!v) return NextResponse.json({ error: "Group not found." }, { status: 404 });
  return NextResponse.json(v);
}

// body.mode: "details" (keep the draw) | "redraw" (new names / rules)
export async function PUT(req: NextRequest, { params }: Ctx) {
  const tok = (await params).token;
  const cur = await organizerView(tok);
  if (!cur) return NextResponse.json({ error: "Group not found." }, { status: 404 });
  const body = await req.json().catch(() => ({}));
  const c = cleanInput({ ...body, names: body.mode === "redraw" ? body.names : cur.people.map((p) => p.name) }, cur.exchange.demo);
  if (!c.ok) return NextResponse.json({ error: c.error }, { status: 400 });
  if (body.mode === "redraw") {
    const r = await redraw(tok, c.input);
    if (!r.ok) return NextResponse.json({ error: r.error }, { status: 400 });
  } else {
    const { title, event_date, budget, note } = c.input;
    await updateDetails(tok, { title, event_date, budget, note });
  }
  return NextResponse.json(await organizerView(tok));
}
