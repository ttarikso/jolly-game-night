import { NextRequest, NextResponse } from "next/server";
import { requireSantaLicense, limited } from "@/lib/santa-auth";
import { cleanInput, createExchange, listExchanges } from "@/lib/santa";

export async function GET(req: NextRequest) {
  const lic = await requireSantaLicense(req);
  if (lic instanceof NextResponse) return lic;
  return NextResponse.json({ exchanges: await listExchanges(lic.id) });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const demo = !!body.demo;
  let licenseId: string | null = null;
  if (demo) {
    if (limited(req, "demo", 6, 60 * 60 * 1000)) return NextResponse.json({ error: "Demo limit reached for now. Try again in an hour." }, { status: 429 });
  } else {
    const lic = await requireSantaLicense(req);
    if (lic instanceof NextResponse) return lic;
    licenseId = lic.id;
  }
  const c = cleanInput(body, demo);
  if (!c.ok) return NextResponse.json({ error: c.error }, { status: 400 });
  try {
    const ex = await createExchange(licenseId, c.input, demo);
    return NextResponse.json({ adminToken: ex.admin_token });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 400 });
  }
}
