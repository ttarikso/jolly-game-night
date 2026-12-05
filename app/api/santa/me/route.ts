import { NextRequest, NextResponse } from "next/server";
import { requireSantaLicense } from "@/lib/santa-auth";

export async function GET(req: NextRequest) {
  const lic = await requireSantaLicense(req);
  if (lic instanceof NextResponse) return lic;
  return NextResponse.json({ ok: true, email: lic.email });
}
