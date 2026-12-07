"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RiArrowRightLine, RiGamepadLine } from "@remixicon/react";
import { Logo, Stage } from "@/components/ui";

export default function Join() {
  const r = useRouter();
  const [pin, setPin] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function go(e: React.FormEvent) {
    e.preventDefault();
    const p = pin.replace(/\D/g, "");
    if (!p) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/rooms/${p}`);
      setBusy(false);
      if (!res.ok) {
        setErr((await res.json()).error || "No game with that PIN.");
        return;
      }
      r.push(`/j/${p}`);
    } catch {
      setBusy(false);
      setErr("Connection error. Please try again.");
    }
  }

  return (
    <Stage className="grid place-items-center p-6">
      <form onSubmit={go} className="w-full max-w-sm text-center">
        <Link href="/" className="inline-block">
          <Logo size="md" />
        </Link>
        <div className="card p-6 mt-8 space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pine-700">
            <RiGamepadLine className="size-4" /> Enter 6-Digit Game PIN
          </div>
          <input
            className="input text-center font-block text-3xl tracking-[.25em] py-3"
            inputMode="numeric"
            autoFocus
            maxLength={7}
            placeholder="000000"
            value={pin}
            onChange={(e) => {
              setPin(e.target.value);
              setErr("");
            }}
            aria-label="Game PIN"
          />
          {err && (
            <p className="text-cran-600 text-sm font-semibold" role="alert">
              {err}
            </p>
          )}
          <button
            type="submit"
            disabled={busy || !pin.trim()}
            className="btn btn-gold w-full h-11 text-base"
          >
            {busy ? "Joining…" : "Enter Game Lobby"}
            {!busy && <RiArrowRightLine className="size-4" />}
          </button>
        </div>
        <p className="mt-5 text-sm text-cream-200/75">
          <Link href="/" className="underline hover:text-gold-300 transition">
            ← Back to Home
          </Link>
        </p>
      </form>
    </Stage>
  );
}
