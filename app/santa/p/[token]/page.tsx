"use client";
import { use, useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  RiQuestionAnswerLine, RiSendPlane2Line, RiHeart3Line, RiThumbDownLine, RiTShirt2Line, RiGift2Line, RiCheckLine,
  RiRefreshLine, RiAddLine, RiCloseLine, RiSpyLine,
} from "@remixicon/react";
import { ErrorNote, SantaFooter, SantaHeader } from "../../_ui";
import { confetti, fmtDate, sapi } from "../../_lib";

type Wishlist = { items: string[]; likes: string; dislikes: string; sizes: string };
type Q = { id: string; q: string; a: string | null };
type View = {
  exchange: { title: string; event_date: string | null; budget: string; note: string; demo: boolean; size: number };
  me: { name: string; wishlist: Wishlist; opened: boolean };
  recipient: { name: string; wishlist: Wishlist };
  asked: Q[];
  inbox: Q[];
  revealed: boolean;
  my_santa: string | null;
};

const isEmpty = (w: Wishlist) => !w.items.length && !w.likes && !w.dislikes && !w.sizes;

function Present({ onOpen, open }: { onOpen: () => void; open: boolean }) {
  return (
    <button type="button" onClick={onOpen} disabled={open} aria-label="Unwrap your present" className={`present block ${open ? "open" : "idle"}`}>
      <span className="box wrap-red block"><span className="ribbon-v" /></span>
      <span className="lid wrap-red block">
        <span className="ribbon-v" />
        <span className="bow" />
        <span className="knot" />
      </span>
    </button>
  );
}

function NameTag({ name, show }: { name: string; show: boolean }) {
  return (
    <div className={`tag-rise ${show ? "show" : ""} relative w-full max-w-[520px] mx-auto`}>
      <Image src="/santa/tag.webp" alt="" width={900} height={549} priority className="w-full h-auto drop-shadow-2xl" />
      <div className="absolute inset-0 flex flex-col justify-center pl-[31%] pr-[13%] pt-[9%] text-[var(--ink)]">
        <span className="text-[10px] sm:text-[12.5px] font-extrabold uppercase tracking-[0.12em] text-[#6e4a26] leading-snug">You're the<br />Secret Santa for</span>
        <span className="f-hand font-bold text-[var(--red)] leading-[0.95] mt-1 break-words" style={{ fontSize: name.length > 12 ? "clamp(34px,7vw,54px)" : "clamp(44px,10vw,74px)" }}>
          {name}
        </span>
      </div>
    </div>
  );
}

function Participant({ token }: { token: string }) {
  const [v, setV] = useState<View | null>(null);
  const [err, setErr] = useState("");
  const [stage, setStage] = useState<"wrapped" | "opening" | "open">("wrapped");

  const load = useCallback(() => sapi<View>(`/api/santa/p/${token}`).then((d) => {
    setV(d);
    return d;
  }).catch((e) => { setErr((e as Error).message); return null; }), [token]);

  useEffect(() => {
    load().then((d) => { if (d?.me.opened) setStage("open"); });
    const onFocus = () => load();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [load]);

  async function unwrap() {
    setStage("opening");
    sapi<View>(`/api/santa/p/${token}`, { method: "POST", body: JSON.stringify({ action: "open" }) }).then(setV).catch(() => {});
    setTimeout(() => confetti(120), 650);
    setTimeout(() => setStage("open"), 1300);
  }

  async function act(body: object) {
    const d = await sapi<View>(`/api/santa/p/${token}`, { method: "POST", body: JSON.stringify(body) });
    setV(d);
  }

  if (err) return <main className="max-w-xl mx-auto px-4 py-12"><ErrorNote msg={err} /></main>;
  if (!v) return <main className="max-w-xl mx-auto px-4 py-20 text-center text-[var(--muted)]">Finding your present…</main>;

  const ex = v.exchange;
  return (
    <main className="max-w-4xl mx-auto px-4 pb-6">
      {/* reveal */}
      <section className="text-center pt-2">
        <p className="f-hand text-3xl text-[var(--red)]">Hi {v.me.name}!</p>
        <h1 className="f-display font-black text-3xl sm:text-5xl leading-tight mt-1">{ex.title}</h1>

        {stage !== "open" ? (
          <div className="mt-6">
            <div className="relative h-[300px] flex items-end justify-center">
              <div className="absolute inset-x-0 bottom-0 flex justify-center pointer-events-none" style={{ zIndex: stage === "opening" ? 5 : 0 }}>
                <div className="w-full"><NameTag name={v.recipient.name} show={stage === "opening"} /></div>
              </div>
              <div className={`transition-opacity duration-500 ${stage === "opening" ? "opacity-0 delay-700" : ""}`}>
                <Present open={stage === "opening"} onOpen={unwrap} />
              </div>
            </div>
            {stage === "wrapped" && (
              <>
                <button onClick={unwrap} className="s-btn s-btn-red text-lg px-9 py-4 mt-8">🎁 Tap to unwrap</button>
                <p className="text-[14px] text-[var(--muted)] mt-3">Make sure nobody's looking over your shoulder!</p>
              </>
            )}
          </div>
        ) : (
          <div className="mt-6">
            <NameTag name={v.recipient.name} show />
            <button onClick={() => { setStage("wrapped"); }} className="mt-3 text-[13.5px] font-bold text-[var(--muted)] inline-flex items-center gap-1 hover:text-[var(--red)]">
              <RiRefreshLine className="size-4" />Unwrap again
            </button>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2 justify-center text-[14px] font-bold">
          {ex.budget && <span className="chip chip-kraft !text-[14px] !py-1.5">💰 Budget {ex.budget}</span>}
          {ex.event_date && <span className="chip chip-green !text-[14px] !py-1.5">📅 {fmtDate(ex.event_date)}</span>}
          <span className="chip chip-red !text-[14px] !py-1.5">👥 {ex.size} people</span>
        </div>
        {ex.note && <p className="mt-4 max-w-xl mx-auto s-card px-5 py-3.5 text-[15px] italic text-[var(--muted)]">“{ex.note}”</p>}
        {v.revealed && v.my_santa && (
          <p className="mt-5 max-w-xl mx-auto rounded-2xl wrap-green text-white px-5 py-4 font-bold">🎉 Reveal time! Your Secret Santa was <span className="f-hand text-3xl">{v.my_santa}</span></p>
        )}
      </section>

      {stage === "open" && (
        <div className="mt-10 grid lg:grid-cols-2 gap-5 items-start">
          {/* their list */}
          <section className="s-card p-6">
            <h2 className="f-display font-extrabold text-2xl flex items-start gap-2 leading-tight"><RiGift2Line className="size-6 shrink-0 mt-0.5 text-[var(--red)]" />{v.recipient.name}'s wish list</h2>
            {isEmpty(v.recipient.wishlist) ? (
              <p className="mt-3 text-[15px] text-[var(--muted)]">Nothing here yet. Check back later, or ask {v.recipient.name} a question below. They won't know it's you.</p>
            ) : (
              <WishView w={v.recipient.wishlist} />
            )}
          </section>

          {/* ask */}
          <section className="s-card p-6">
            <h2 className="f-display font-extrabold text-2xl flex items-start gap-2 leading-tight"><RiSpyLine className="size-6 shrink-0 mt-0.5 text-[var(--green)]" />Ask {v.recipient.name} anonymously</h2>
            <p className="text-[14.5px] text-[var(--muted)] mt-1">They'll see it as “a question from your Secret Santa”.</p>
            <AskBox onSend={(text) => act({ action: "ask", text })} placeholder={`e.g. What's your favorite snack? Size for a sweater?`} />
            {v.asked.length > 0 && (
              <ul className="mt-4 space-y-2.5">
                {v.asked.map((q) => (
                  <li key={q.id} className="rounded-2xl bg-[var(--paper)] border border-[#efe2cf] px-4 py-3">
                    <p className="font-bold text-[15px]">{q.q}</p>
                    <p className={`text-[14.5px] mt-1 ${q.a ? "text-[var(--green)] font-semibold" : "text-[var(--muted)] italic"}`}>{q.a ? `↳ ${q.a}` : "Waiting for an answer…"}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* inbox */}
          <section className="s-card p-6">
            <h2 className="f-display font-extrabold text-2xl flex items-start gap-2 leading-tight"><RiQuestionAnswerLine className="size-6 shrink-0 mt-0.5 text-[var(--red)]" />Questions from your Santa</h2>
            {v.inbox.length === 0 ? (
              <p className="mt-3 text-[15px] text-[var(--muted)]">No questions yet. Whoever drew you may ask something here.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {v.inbox.map((q) => <InboxItem key={q.id} q={q} onAnswer={(text) => act({ action: "answer", id: q.id, text })} />)}
              </ul>
            )}
          </section>

          {/* my list */}
          <section className="s-card p-6 lg:row-span-2">
            <h2 className="f-display font-extrabold text-2xl flex items-start gap-2 leading-tight"><RiHeart3Line className="size-6 shrink-0 mt-0.5 text-[var(--red)]" />Your wish list</h2>
            <p className="text-[14.5px] text-[var(--muted)] mt-1">Help your Secret Santa out. They see this as soon as you save.</p>
            <WishEditor initial={v.me.wishlist} onSave={(wishlist) => act({ action: "wishlist", wishlist })} />
          </section>
        </div>
      )}
    </main>
  );
}

function WishView({ w }: { w: Wishlist }) {
  return (
    <div className="mt-4 space-y-4">
      {w.items.length > 0 && (
        <ul className="space-y-2">
          {w.items.map((it, i) => (
            <li key={i} className="flex gap-3 items-start">
              <span className="mt-1 w-5 h-5 rounded-md wrap-red shrink-0 relative"><span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-[var(--gold)]" /></span>
              <span className="text-[15.5px] font-semibold break-words min-w-0">{it}</span>
            </li>
          ))}
        </ul>
      )}
      {w.likes && <p className="text-[15px]"><RiHeart3Line className="inline size-4 text-[var(--red)] -mt-0.5 mr-1" /><b>Loves:</b> {w.likes}</p>}
      {w.dislikes && <p className="text-[15px]"><RiThumbDownLine className="inline size-4 text-[var(--muted)] -mt-0.5 mr-1" /><b>Please no:</b> {w.dislikes}</p>}
      {w.sizes && <p className="text-[15px]"><RiTShirt2Line className="inline size-4 text-[var(--green)] -mt-0.5 mr-1" /><b>Sizes:</b> {w.sizes}</p>}
    </div>
  );
}

function AskBox({ onSend, placeholder }: { onSend: (t: string) => Promise<void>; placeholder: string }) {
  const [t, setT] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  return (
    <form className="mt-3 flex gap-2" onSubmit={async (e) => {
      e.preventDefault(); if (!t.trim()) return;
      setBusy(true); setErr("");
      try { await onSend(t); setT(""); } catch (e2) { setErr((e2 as Error).message); } finally { setBusy(false); }
    }}>
      <input className="s-input" value={t} onChange={(e) => setT(e.target.value)} placeholder={placeholder} maxLength={300} aria-label="Your anonymous question" />
      <button className="s-btn s-btn-green !px-4" disabled={busy || !t.trim()} aria-label="Send question"><RiSendPlane2Line className="size-5" /></button>
      {err && <span className="sr-only" role="alert">{err}</span>}
    </form>
  );
}

function InboxItem({ q, onAnswer }: { q: Q; onAnswer: (t: string) => Promise<void> }) {
  const [t, setT] = useState(q.a || "");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <li className="rounded-2xl bg-[var(--paper)] border border-[#efe2cf] px-4 py-3">
      <p className="text-[12.5px] font-extrabold uppercase tracking-wider text-[var(--muted)]">Your Secret Santa asks</p>
      <p className="font-bold text-[15.5px] mt-0.5">{q.q}</p>
      <form className="mt-2 flex gap-2" onSubmit={async (e) => {
        e.preventDefault(); if (!t.trim()) return;
        setBusy(true);
        try { await onAnswer(t); setSaved(true); setTimeout(() => setSaved(false), 1800); } finally { setBusy(false); }
      }}>
        <input className="s-input !py-2" value={t} onChange={(e) => setT(e.target.value)} placeholder="Your answer" maxLength={300} aria-label="Your answer" />
        <button className="s-btn s-btn-red s-btn-sm" disabled={busy || !t.trim()}>{saved ? <RiCheckLine className="size-4" /> : "Reply"}</button>
      </form>
    </li>
  );
}

function WishEditor({ initial, onSave }: { initial: Wishlist; onSave: (w: Wishlist) => Promise<void> }) {
  const [w, setW] = useState<Wishlist>({ ...initial, items: initial.items.length ? initial.items : ["", ""] });
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [err, setErr] = useState("");
  const setItem = (i: number, s: string) => setW({ ...w, items: w.items.map((x, j) => (j === i ? s : x)) });
  return (
    <form className="mt-4 space-y-4" onSubmit={async (e) => {
      e.preventDefault(); setBusy(true); setErr("");
      try { await onSave({ ...w, items: w.items.filter((x) => x.trim()) }); setSaved(true); setTimeout(() => setSaved(false), 2200); }
      catch (e2) { setErr((e2 as Error).message); } finally { setBusy(false); }
    }}>
      <div className="space-y-2">
        <span className="s-label">Gift ideas</span>
        {w.items.map((it, i) => (
          <div key={i} className="flex gap-2">
            <input className="s-input !py-2.5" value={it} onChange={(e) => setItem(i, e.target.value)} placeholder={i === 0 ? "e.g. A good book about design" : "Another idea (a link works too)"} maxLength={160} aria-label={`Gift idea ${i + 1}`} />
            <button type="button" aria-label="Remove idea" onClick={() => setW({ ...w, items: w.items.filter((_, j) => j !== i) })} className="p-2 rounded-full text-[var(--muted)] hover:text-[var(--red)]"><RiCloseLine className="size-5" /></button>
          </div>
        ))}
        {w.items.length < 8 && <button type="button" onClick={() => setW({ ...w, items: [...w.items, ""] })} className="s-btn s-btn-paper s-btn-sm"><RiAddLine className="size-4" />Add idea</button>}
      </div>
      <label className="block space-y-1.5"><span className="s-label">I love…</span>
        <input className="s-input" value={w.likes} onChange={(e) => setW({ ...w, likes: e.target.value })} placeholder="Dark chocolate, plants, sci-fi, cozy socks" maxLength={400} /></label>
      <label className="block space-y-1.5"><span className="s-label">Please no…</span>
        <input className="s-input" value={w.dislikes} onChange={(e) => setW({ ...w, dislikes: e.target.value })} placeholder="Candles, mugs, anything with nuts" maxLength={400} /></label>
      <label className="block space-y-1.5"><span className="s-label">Sizes</span>
        <input className="s-input" value={w.sizes} onChange={(e) => setW({ ...w, sizes: e.target.value })} placeholder="T-shirt M, socks 42" maxLength={200} /></label>
      <ErrorNote msg={err} />
      <button className="s-btn s-btn-red w-full" disabled={busy}>{saved ? <><RiCheckLine className="size-5" />Saved!</> : busy ? "Saving…" : "Save my wish list"}</button>
    </form>
  );
}

export default function Page({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params);
  return (
    <>
      <SantaHeader />
      <Participant token={token} />
      <SantaFooter />
    </>
  );
}
