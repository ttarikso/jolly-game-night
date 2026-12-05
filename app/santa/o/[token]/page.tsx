"use client";
import { Suspense, use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  RiFileCopyLine, RiWhatsappLine, RiMailLine, RiCheckLine, RiEyeLine, RiTimeLine, RiListCheck3, RiEditLine,
  RiShuffleLine, RiShieldKeyholeLine, RiGift2Line, RiShareLine,
} from "@remixicon/react";
import { ErrorNote, SantaFooter, SantaHeader } from "../../_ui";
import { GroupForm, FormValue } from "../../_form";
import { confetti, fmtDate, sapi } from "../../_lib";

type Person = { name: string; token: string; opened: boolean; wishlist: boolean; gives_to: string | null };
type View = {
  exchange: { title: string; event_date: string | null; budget: string; note: string; exclusions: [string, string][]; demo: boolean; drawn_at: string };
  revealed: boolean;
  people: Person[];
};

function inviteText(v: View, p: Person, url: string) {
  const bits = [
    `Hi ${p.name}! 🎁 Names for "${v.exchange.title}" have been drawn.`,
    `Open your private link to unwrap who you're buying for:`,
    url,
  ];
  if (v.exchange.budget) bits.push(`Budget: ${v.exchange.budget}`);
  if (v.exchange.event_date) bits.push(`Exchange: ${fmtDate(v.exchange.event_date)}`);
  bits.push(`This link is only for you, so please don't share it.`);
  return bits.join("\n");
}

function Organizer({ token }: { token: string }) {
  const sp = useSearchParams();
  const [v, setV] = useState<View | null>(null);
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState("");
  const [edit, setEdit] = useState<null | "details" | "redraw">(null);
  const [busy, setBusy] = useState(false);
  const [formErr, setFormErr] = useState("");
  const [origin, setOrigin] = useState("");

  const load = useCallback(() => sapi<View>(`/api/santa/o/${token}`).then(setV).catch((e) => setErr((e as Error).message)), [token]);
  useEffect(() => {
    setOrigin(window.location.origin);
    load();
    if (sp.get("new") === "1") setTimeout(() => confetti(110), 250);
  }, [load, sp]);

  const link = (p: Person) => `${origin}/santa/p/${p.token}`;
  async function copy(text: string, id: string) {
    try { await navigator.clipboard.writeText(text); } catch {}
    setCopied(id);
    setTimeout(() => setCopied(""), 1800);
  }
  async function share(p: Person) {
    const text = inviteText(v!, p, link(p));
    if (navigator.share) { try { await navigator.share({ text }); return; } catch { return; } }
    copy(text, `msg-${p.token}`);
  }

  async function save(mode: "details" | "redraw", f: FormValue) {
    setFormErr(""); setBusy(true);
    try {
      const nv = await sapi<View>(`/api/santa/o/${token}`, { method: "PUT", body: JSON.stringify({ ...f, mode }) });
      setV(nv); setEdit(null);
      if (mode === "redraw") confetti(70);
    } catch (e) { setFormErr((e as Error).message); }
    finally { setBusy(false); }
  }

  if (err) return <main className="max-w-xl mx-auto px-4 py-10"><ErrorNote msg={err} /></main>;
  if (!v) return <main className="max-w-xl mx-auto px-4 py-16 text-center text-[var(--muted)]">Unwrapping…</main>;

  const opened = v.people.filter((p) => p.opened).length;
  const anyOpened = opened > 0;
  const form: FormValue = {
    title: v.exchange.title, event_date: v.exchange.event_date || "", budget: v.exchange.budget, note: v.exchange.note,
    names: v.people.map((p) => p.name), exclusions: v.exchange.exclusions,
  };

  return (
    <main className="max-w-4xl mx-auto px-4 pt-2 pb-6 space-y-5">
      {v.exchange.demo && (
        <div className="rounded-2xl kraft px-5 py-3.5 text-[14.5px] font-semibold border border-[var(--kraft-d)] flex flex-wrap gap-3 justify-between items-center">
          <span>🎁 Demo group. Open one or two links below to see exactly what your guests will see.</span>
          <Link href="/santa/activate" className="underline">Activate full version</Link>
        </div>
      )}

      {/* header card */}
      <section className="relative overflow-hidden rounded-[26px] wrap-red text-white p-7 sm:p-9 shadow-xl">
        <div className="absolute inset-y-0 right-14 w-9 bg-[var(--gold)]/90 hidden sm:block" />
        <div className="relative max-w-[80%]">
          <p className="f-hand text-2xl text-[#ffe6a8]">Names are drawn!</p>
          <h1 className="f-display font-black text-4xl sm:text-5xl leading-tight">{v.exchange.title}</h1>
          <div className="mt-3 flex flex-wrap gap-2 text-[14px] font-bold">
            {v.exchange.event_date && <span className="rounded-full bg-white/15 px-3 py-1">📅 {fmtDate(v.exchange.event_date)}</span>}
            {v.exchange.budget && <span className="rounded-full bg-white/15 px-3 py-1">💰 {v.exchange.budget}</span>}
            <span className="rounded-full bg-white/15 px-3 py-1">👥 {v.people.length} people</span>
            <span className="rounded-full bg-white/15 px-3 py-1">🔓 {opened}/{v.people.length} opened</span>
          </div>
        </div>
      </section>

      {/* privacy note */}
      <div className="s-card p-4 sm:p-5 flex gap-3 items-start">
        <RiShieldKeyholeLine className="size-6 text-[var(--green)] shrink-0 mt-0.5" />
        <p className="text-[14.5px] text-[var(--muted)] leading-relaxed">
          <b className="text-[var(--ink)]">Send each person only their own link.</b> You can't see who drew whom here. Opening someone else's link would show
          their match and mark it as opened, so everyone can trust the draw. Save this page: it's your organizer link.
        </p>
      </div>

      {/* people */}
      <section className="s-card p-5 sm:p-7">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h2 className="f-display font-extrabold text-2xl">Send the links</h2>
          <button onClick={() => copy(window.location.href, "org")} className="s-btn s-btn-paper s-btn-sm">
            {copied === "org" ? <RiCheckLine className="size-4" /> : <RiFileCopyLine className="size-4" />}Copy organizer link
          </button>
        </div>
        <ul className="mt-4 divide-y divide-[#efe2cf]">
          {v.people.map((p) => {
            const text = origin ? inviteText(v, p, link(p)) : "";
            return (
              <li key={p.token} className="py-3.5 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-3 flex-1 min-w-[180px]">
                  <span className="kraft w-10 h-10 rounded-full grid place-items-center f-display font-black text-lg text-[#4a2f14] shrink-0">{p.name.slice(0, 1).toUpperCase()}</span>
                  <div className="min-w-0">
                    <p className="font-extrabold text-[16px] truncate">{p.name}</p>
                    <div className="flex flex-wrap gap-1.5 mt-0.5">
                      {p.opened ? <span className="chip chip-green"><RiEyeLine className="size-3.5" />Opened</span> : <span className="chip chip-kraft"><RiTimeLine className="size-3.5" />Not opened yet</span>}
                      {p.wishlist && <span className="chip chip-red"><RiListCheck3 className="size-3.5" />Wish list</span>}
                      {p.gives_to && <span className="chip chip-green"><RiGift2Line className="size-3.5" />Gave to {p.gives_to}</span>}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button onClick={() => copy(link(p), p.token)} className="s-btn s-btn-paper s-btn-sm" aria-label={`Copy ${p.name}'s link`}>
                    {copied === p.token ? <RiCheckLine className="size-4 text-[var(--green)]" /> : <RiFileCopyLine className="size-4" />}{copied === p.token ? "Copied" : "Link"}
                  </button>
                  <a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className="s-btn s-btn-paper s-btn-sm" aria-label={`Send to ${p.name} on WhatsApp`}>
                    <RiWhatsappLine className="size-4 text-[#25D366]" />WhatsApp
                  </a>
                  <a href={`mailto:?subject=${encodeURIComponent(`Your Secret Santa: ${v.exchange.title}`)}&body=${encodeURIComponent(text)}`} className="s-btn s-btn-paper s-btn-sm" aria-label={`Email ${p.name}`}>
                    <RiMailLine className="size-4" />Email
                  </a>
                  <button onClick={() => share(p)} className="s-btn s-btn-paper s-btn-sm" aria-label={`Share ${p.name}'s invite`}>
                    {copied === `msg-${p.token}` ? <RiCheckLine className="size-4" /> : <RiShareLine className="size-4" />}Share
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
        {v.revealed && <p className="mt-4 text-[14px] text-[var(--muted)]">🎉 The exchange date has passed, so the matches are revealed.</p>}
      </section>

      {/* edit */}
      <section className="s-card p-5 sm:p-7">
        <h2 className="f-display font-extrabold text-2xl">Change something?</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={() => setEdit(edit === "details" ? null : "details")} className="s-btn s-btn-paper s-btn-sm"><RiEditLine className="size-4" />Edit date, budget &amp; note</button>
          <button onClick={() => setEdit(edit === "redraw" ? null : "redraw")} disabled={anyOpened} className="s-btn s-btn-paper s-btn-sm"><RiShuffleLine className="size-4" />Change people &amp; redraw</button>
        </div>
        {anyOpened && <p className="text-[13.5px] text-[var(--muted)] mt-2">Redrawing is off because someone has already unwrapped their name.</p>}
        {edit && (
          <div className="mt-5">
            {edit === "details" ? (
              <DetailsForm initial={form} busy={busy} error={formErr} onSubmit={(f) => save("details", f)} />
            ) : (
              <GroupForm initial={form} max={v.exchange.demo ? 8 : 60} submitLabel="Save & redraw names" busy={busy} error={formErr} onSubmit={(f) => save("redraw", f)} />
            )}
          </div>
        )}
      </section>
    </main>
  );
}

function DetailsForm({ initial, busy, error, onSubmit }: { initial: FormValue; busy: boolean; error: string; onSubmit: (f: FormValue) => void }) {
  const [f, setF] = useState(initial);
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(f); }} className="space-y-4">
      <label className="block space-y-1.5"><span className="s-label">Group name</span>
        <input className="s-input" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} maxLength={80} /></label>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5"><span className="s-label">Exchange date</span>
          <input className="s-input" type="date" value={f.event_date} onChange={(e) => setF({ ...f, event_date: e.target.value })} /></label>
        <label className="block space-y-1.5"><span className="s-label">Budget</span>
          <input className="s-input" value={f.budget} onChange={(e) => setF({ ...f, budget: e.target.value })} maxLength={40} /></label>
      </div>
      <label className="block space-y-1.5"><span className="s-label">Note for everyone</span>
        <textarea className="s-input min-h-[84px]" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} maxLength={500} /></label>
      <ErrorNote msg={error} />
      <button className="s-btn s-btn-green" disabled={busy}>{busy ? "Saving…" : "Save changes"}</button>
    </form>
  );
}

export default function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params);
  return (
    <>
      <SantaHeader right={<Link href="/santa/groups" className="s-btn s-btn-paper s-btn-sm">My groups</Link>} />
      <Suspense fallback={null}><Organizer token={token} /></Suspense>
      <SantaFooter />
    </>
  );
}
