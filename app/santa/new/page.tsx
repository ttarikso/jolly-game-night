"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { SantaFooter, SantaHeader } from "../_ui";
import { GroupForm, FormValue } from "../_form";
import { getSantaKey, sapi } from "../_lib";

const DEMO: FormValue = {
  title: "Our Secret Santa (demo)", event_date: "", budget: "$25", note: "",
  names: ["You", "Emma", "Liam", "Sofia", "Noah"], exclusions: [],
};
const BLANK: FormValue = { title: "", event_date: "", budget: "", note: "", names: [], exclusions: [] };

function NewGroup() {
  const r = useRouter();
  const sp = useSearchParams();
  const [demo, setDemo] = useState(sp.get("demo") === "1");
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!demo && !getSantaKey()) setDemo(true);
    setReady(true);
  }, [demo]);

  async function submit(v: FormValue) {
    setErr(""); setBusy(true);
    try {
      const d = await sapi<{ adminToken: string }>("/api/santa/exchanges", { method: "POST", body: JSON.stringify({ ...v, demo }) });
      r.push(`/santa/o/${d.adminToken}?new=1`);
    } catch (e) {
      setErr((e as Error).message);
      setBusy(false);
    }
  }

  if (!ready) return null;
  return (
    <main className="max-w-3xl mx-auto px-4 pt-2 pb-6">
      {demo && (
        <div className="mb-5 rounded-2xl kraft px-5 py-3.5 text-[14.5px] font-semibold flex flex-wrap items-center justify-between gap-3 border border-[var(--kraft-d)]">
          <span>🎁 Free demo: up to 8 people, every feature included.</span>
          <Link href="/santa/activate" className="underline">Have an order? Activate it</Link>
        </div>
      )}
      <p className="f-hand text-2xl text-[var(--red)]">Let's get wrapping</p>
      <h1 className="f-display font-black text-4xl sm:text-5xl mb-6">New Secret Santa</h1>
      <GroupForm initial={demo ? DEMO : BLANK} max={demo ? 8 : 60} submitLabel="Draw names" busy={busy} error={err} onSubmit={submit} />
    </main>
  );
}

export default function Page() {
  return (
    <>
      <SantaHeader />
      <Suspense fallback={null}><NewGroup /></Suspense>
      <SantaFooter />
    </>
  );
}
