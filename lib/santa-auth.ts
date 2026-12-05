import { NextRequest, NextResponse } from "next/server";
import { licenseByKey } from "./store";
import type { License } from "./types";

export async function requireSantaLicense(req: NextRequest): Promise<License | NextResponse> {
  const lic = await licenseByKey(req.headers.get("x-license-key") || "", "santa");
  if (!lic) return NextResponse.json({ error: "Your access key was not recognised. Please activate your order again." }, { status: 401 });
  return lic;
}

const hits = new Map<string, { n: number; t: number }>();
/** Small in-memory limiter per IP and bucket. */
export function limited(req: NextRequest, bucket: string, max: number, windowMs = 10 * 60 * 1000) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  const k = `${bucket}:${ip}`;
  const h = hits.get(k) || { n: 0, t: Date.now() };
  if (Date.now() - h.t > windowMs) { h.n = 0; h.t = Date.now(); }
  h.n++;
  hits.set(k, h);
  return h.n > max;
}
