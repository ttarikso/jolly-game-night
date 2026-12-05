"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { RiArrowRightLine } from "@remixicon/react";
import { ErrorNote, SantaFooter, SantaHeader } from "../_ui";
import { sapi, setSantaKey } from "../_lib";

export default function Activate() {
  const r = useRouter();
  const [mode, setMode] = useState<"order" | "key">("order");
  const [orderId, setOrder] = useState("");
  const [email, setEmail] = useState("");
  const [key, setKey] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(""); setBusy(true);
    try {
      if (mode === "key") {
        setSantaKey(key.trim().toUpperCase());
        await sapi("/api/santa/me");
      } else {
        const d = await sapi<{ key: string }>("/api/santa/redeem", { method: "POST", body: JSON.stringify({ orderId, email }) });
        setSantaKey(d.key);
      }
      r.push("/santa/groups");
    } catch (e) {
      setErr((e as Error).message);
    } finally { setBusy(false); }
  }

  return (
    <>
      <SantaHeader />
      <main className="max-w-md mx-auto px-4 pt-6 pb-10">
        <form onSubmit={submit} className="s-card p-7 space-y-5">
          <div className="flex gap-1 rounded-full bg-[var(--paper-2)] p-1">
            {(["order", "key"] as const).map((m) => (
              <button key={m} type="button" onClick={() => { setMode(m); setErr(""); }}
                className={`flex-1 rounded-full py-2 text-[14px] font-extrabold transition ${mode === m ? "bg-white shadow text-[var(--ink)]" : "text-[var(--muted)]"}`}>
                {m === "order" ? "Etsy order" : "Access key"}
              </button>
            ))}
          </div>
          <div>
            <h1 className="f-display font-black text-3xl">{mode === "order" ? "Unwrap your access" : "Welcome back"}</h1>
            <p className="text-[var(--muted)] mt-1 text-[15px]">
              {mode === "order" ? "Enter the order number from your Etsy receipt and your email. You only do this once." : "Enter your SS-XXXX-XXXX-XXXX key."}
            </p>
          </div>
          {mode === "order" ? (
            <>
              <label className="block space-y-1.5"><span className="s-label">Etsy order number</span>
                <input className="s-input" inputMode="numeric" value={orderId} onChange={(e) => setOrder(e.target.value)} placeholder="e.g. 3456789012" required /></label>
              <label className="block space-y-1.5"><span className="s-label">Your email</span>
                <input className="s-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></label>
              <p className="text-[13px] text-[var(--muted)]">Use the same order number and email to sign in again on any device.</p>
            </>
          ) : (
            <label className="block space-y-1.5"><span className="s-label">Access key</span>
              <input className="s-input font-mono uppercase tracking-wider" value={key} onChange={(e) => setKey(e.target.value)} placeholder="SS-XXXX-XXXX-XXXX" required /></label>
          )}
          <ErrorNote msg={err} />
          <button className="s-btn s-btn-red w-full" disabled={busy}>{busy ? "Checking…" : "Continue"} <RiArrowRightLine className="size-5" /></button>
        </form>
      </main>
      <SantaFooter />
    </>
  );
}
