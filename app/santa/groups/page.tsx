"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RiAddLine, RiArrowRightSLine, RiLogoutBoxRLine } from "@remixicon/react";
import { ErrorNote, SantaFooter, SantaHeader } from "../_ui";
import { clearSantaKey, fmtDate, getSantaKey, sapi } from "../_lib";

type Row = { admin_token: string; title: string; event_date: string | null; people: number; opened: number; created_at: string };

export default function Groups() {
  const r = useRouter();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!getSantaKey()) { r.replace("/santa/activate"); return; }
    sapi<{ exchanges: Row[] }>("/api/santa/exchanges").then((d) => setRows(d.exchanges)).catch((e) => {
      setErr((e as Error).message);
      if (/not recognised/.test((e as Error).message)) { clearSantaKey(); r.replace("/santa/activate"); }
    });
  }, [r]);

  return (
    <>
      <SantaHeader right={<button onClick={() => { clearSantaKey(); r.push("/santa"); }} className="s-btn s-btn-paper s-btn-sm"><RiLogoutBoxRLine className="size-4" />Sign out</button>} />
      <main className="max-w-3xl mx-auto px-4 pt-4 pb-6">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <p className="f-hand text-2xl text-[var(--red)]">Your gift exchanges</p>
            <h1 className="f-display font-black text-4xl">My groups</h1>
          </div>
          <Link href="/santa/new" className="s-btn s-btn-red"><RiAddLine className="size-5" />New group</Link>
        </div>
        <div className="mt-6 space-y-3">
          <ErrorNote msg={err} />
          {rows === null && !err && <p className="text-[var(--muted)]">Loading…</p>}
          {rows?.length === 0 && (
            <div className="s-card p-8 text-center">
              <p className="f-display font-extrabold text-2xl">No groups yet</p>
              <p className="text-[var(--muted)] mt-1">Family, office, friends: make one for each. There's no limit.</p>
              <Link href="/santa/new" className="s-btn s-btn-red mt-5">Create your first group</Link>
            </div>
          )}
          {rows?.map((g) => (
            <Link key={g.admin_token} href={`/santa/o/${g.admin_token}`} className="s-card p-5 flex items-center gap-4 hover:border-[var(--kraft)] transition">
              <div className="wrap-red w-12 h-12 rounded-xl shrink-0 relative">
                <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-2 bg-[var(--gold)]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="f-display font-extrabold text-xl truncate">{g.title}</p>
                <p className="text-[14px] text-[var(--muted)]">{g.people} people · {g.opened}/{g.people} opened{g.event_date ? ` · ${fmtDate(g.event_date)}` : ""}</p>
              </div>
              <RiArrowRightSLine className="size-6 text-[var(--muted)]" />
            </Link>
          ))}
        </div>
      </main>
      <SantaFooter />
    </>
  );
}
