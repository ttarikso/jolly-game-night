"use client";
import { useMemo, useRef, useState } from "react";
import { RiAddLine, RiCloseLine, RiForbid2Line, RiShuffleLine, RiClipboardLine } from "@remixicon/react";
import { ErrorNote } from "./_ui";

export type FormValue = {
  title: string; event_date: string; budget: string; note: string; names: string[]; exclusions: [string, string][];
};

export function GroupForm({
  initial, max, submitLabel, busy, error, onSubmit, lockNames = false,
}: {
  initial: FormValue; max: number; submitLabel: string; busy: boolean; error: string;
  onSubmit: (v: FormValue) => void; lockNames?: boolean;
}) {
  const [v, setV] = useState<FormValue>({ ...initial, names: initial.names.length ? initial.names : ["", "", ""] });
  const [paste, setPaste] = useState(false);
  const [pasteText, setPasteText] = useState("");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const clean = useMemo(() => v.names.map((n) => n.trim()).filter(Boolean), [v.names]);
  const set = (patch: Partial<FormValue>) => setV((x) => ({ ...x, ...patch }));

  function setName(i: number, name: string) {
    const old = v.names[i]?.trim();
    const names = v.names.slice();
    names[i] = name;
    // keep rules pointing at the renamed person
    const exclusions = v.exclusions.map(([x, y]) => [x === old ? name.trim() : x, y === old ? name.trim() : y] as [string, string]);
    set({ names, exclusions });
  }
  function addRow(focus = true) {
    if (v.names.length >= max) return;
    set({ names: [...v.names, ""] });
    if (focus) setTimeout(() => refs.current[v.names.length]?.focus(), 0);
  }
  function removeRow(i: number) {
    const gone = v.names[i]?.trim();
    set({ names: v.names.filter((_, j) => j !== i), exclusions: v.exclusions.filter(([x, y]) => x !== gone && y !== gone) });
  }
  function applyPaste() {
    const list = pasteText.split(/[\n,;]+/).map((s) => s.trim()).filter(Boolean);
    const merged = Array.from(new Set([...clean, ...list])).slice(0, max);
    set({ names: merged.length ? merged : ["", "", ""] });
    setPaste(false); setPasteText("");
  }
  function addRule() {
    if (!a || !b || a === b) return;
    if (v.exclusions.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) return;
    set({ exclusions: [...v.exclusions, [a, b]] });
    setA(""); setB("");
  }

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSubmit({ ...v, names: clean, exclusions: v.exclusions.filter(([x, y]) => clean.includes(x) && clean.includes(y)) }); }}
      className="space-y-5"
    >
      {/* details */}
      <section className="s-card p-6 sm:p-7 space-y-4">
        <h2 className="f-display font-extrabold text-2xl">The exchange</h2>
        <label className="block space-y-1.5"><span className="s-label">Group name</span>
          <input className="s-input" value={v.title} onChange={(e) => set({ title: e.target.value })} placeholder="e.g. Yılmaz Family Christmas, Design Team 2026" maxLength={80} /></label>
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5"><span className="s-label">Exchange date</span>
            <input className="s-input" type="date" value={v.event_date} onChange={(e) => set({ event_date: e.target.value })} /></label>
          <label className="block space-y-1.5"><span className="s-label">Budget</span>
            <input className="s-input" value={v.budget} onChange={(e) => set({ budget: e.target.value })} placeholder="e.g. $25, around €30" maxLength={40} /></label>
        </div>
        <label className="block space-y-1.5"><span className="s-label">Note for everyone (optional)</span>
          <textarea className="s-input min-h-[84px]" value={v.note} onChange={(e) => set({ note: e.target.value })} placeholder="Gifts open after dinner on the 24th. Handmade gifts welcome!" maxLength={500} /></label>
      </section>

      {/* names */}
      <section className="s-card p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h2 className="f-display font-extrabold text-2xl">Who's in? <span className="text-[var(--muted)] text-lg font-bold">({clean.length}/{max})</span></h2>
          {!lockNames && (
            <button type="button" onClick={() => setPaste((p) => !p)} className="s-btn s-btn-paper s-btn-sm"><RiClipboardLine className="size-4" />Paste a list</button>
          )}
        </div>
        {lockNames ? (
          <p className="mt-2 text-[14.5px] text-[var(--muted)]">Names are locked because someone already opened their link.</p>
        ) : paste ? (
          <div className="mt-4 space-y-3">
            <textarea className="s-input min-h-[140px]" value={pasteText} onChange={(e) => setPasteText(e.target.value)} placeholder={"One name per line, or separated by commas\nAnna\nMehmet\nJulia"} autoFocus />
            <button type="button" onClick={applyPaste} className="s-btn s-btn-green s-btn-sm">Add these names</button>
          </div>
        ) : (
          <>
            <div className="mt-4 grid sm:grid-cols-2 gap-2.5">
              {v.names.map((n, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="w-7 text-right f-hand text-xl text-[var(--kraft-d)]">{i + 1}</span>
                  <input
                    ref={(el) => { refs.current[i] = el; }}
                    className="s-input !py-2.5"
                    value={n}
                    maxLength={40}
                    onChange={(e) => setName(i, e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); if (i === v.names.length - 1) addRow(); else refs.current[i + 1]?.focus(); } }}
                    placeholder="Name"
                    aria-label={`Person ${i + 1}`}
                  />
                  <button type="button" onClick={() => removeRow(i)} aria-label="Remove" className="p-2 rounded-full text-[var(--muted)] hover:text-[var(--red)] hover:bg-[rgba(179,32,42,.08)]">
                    <RiCloseLine className="size-5" />
                  </button>
                </div>
              ))}
            </div>
            <button type="button" onClick={() => addRow()} disabled={v.names.length >= max} className="s-btn s-btn-paper s-btn-sm mt-4"><RiAddLine className="size-4" />Add person</button>
          </>
        )}
        <p className="mt-4 text-[13.5px] text-[var(--muted)]">Organizing? Add yourself too. You won't see anyone else's match.</p>
      </section>

      {/* rules */}
      <section className="s-card p-6 sm:p-7">
        <h2 className="f-display font-extrabold text-2xl flex items-center gap-2"><RiForbid2Line className="size-6 text-[var(--red)]" />Don't pair <span className="text-[var(--muted)] text-lg font-bold">(optional)</span></h2>
        <p className="text-[14.5px] text-[var(--muted)] mt-1">Couples, roommates, last year's match. They won't draw each other, in either direction.</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <select className="s-input !w-auto min-w-[150px]" value={a} onChange={(e) => setA(e.target.value)} aria-label="First person">
            <option value="">Choose…</option>
            {clean.map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
          <span className="f-hand text-2xl text-[var(--muted)]">&amp;</span>
          <select className="s-input !w-auto min-w-[150px]" value={b} onChange={(e) => setB(e.target.value)} aria-label="Second person">
            <option value="">Choose…</option>
            {clean.filter((n) => n !== a).map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
          <button type="button" onClick={addRule} disabled={!a || !b} className="s-btn s-btn-green s-btn-sm"><RiAddLine className="size-4" />Add rule</button>
        </div>
        {v.exclusions.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {v.exclusions.map(([x, y], i) => (
              <span key={`${x}-${y}`} className="chip chip-red !py-1.5 !text-[13.5px]">
                {x} ✕ {y}
                <button type="button" aria-label="Remove rule" onClick={() => set({ exclusions: v.exclusions.filter((_, j) => j !== i) })}><RiCloseLine className="size-4" /></button>
              </span>
            ))}
          </div>
        )}
      </section>

      <ErrorNote msg={error} />
      <div className="flex justify-center pt-1">
        <button className="s-btn s-btn-red text-lg px-9 py-4" disabled={busy || clean.length < 3}>
          <RiShuffleLine className="size-5" />{busy ? "Drawing names…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
