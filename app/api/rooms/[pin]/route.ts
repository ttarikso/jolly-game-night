import { NextRequest, NextResponse } from "next/server";
import { getRoomMeta } from "@/lib/store";

// Public: players only learn that the room exists, its title and whether it uses teams.
// Cached at Vercel Edge CDN for 30s so 50 simultaneous QR scans hit Supabase only once.
export async function GET(_req: NextRequest, { params }: { params: Promise<{ pin: string }> }) {
  const pin = (await params).pin.replace(/\D/g, "");
  if (pin.length !== 6) {
    return NextResponse.json({ error: "No game with that PIN. Check the number on the big screen." }, { status: 404 });
  }
  const meta = await getRoomMeta(pin);
  if (!meta) {
    return NextResponse.json({ error: "No game with that PIN. Check the number on the big screen." }, { status: 404 });
  }
  return NextResponse.json(meta, {
    headers: {
      "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
    },
  });
}
