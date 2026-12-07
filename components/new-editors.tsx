"use client";
import type { BingoData, MostLikelyData, ImpostorData, WheelData, PriceData } from "@/lib/types";
import { useLang } from "@/lib/i18n";
import { tx } from "@/lib/i18n-extra";
import { generateLocalizedGameData } from "@/lib/i18n-content";

export function BingoEditor({ data, onChange }: { data: BingoData; onChange: (d: BingoData) => void }) {
  const [lang] = useLang();
  const ex = tx(lang);
  const items = data.items || [];
  const set = (list: BingoData["items"]) => onChange({ items: list });
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-cream-200/85 text-sm">
          {ex.bingoInfo.replace("{n}", String(items.length))}
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-gold text-sm" onClick={() => set([...items, { emoji: "🎄", label: "" }])}>
            {ex.addTile}
          </button>
          <button
            type="button"
            className="btn btn-ghost text-sm"
            onClick={() => set((generateLocalizedGameData(lang, "bingo", "mix", 32) as BingoData).items)}
          >
            {ex.resetTiles}
          </button>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
        {items.map((it, i) => (
          <div key={i} className="card p-3 flex items-center gap-2">
            <input
              className="input !w-14 text-center text-2xl !px-1 !py-1"
              value={it.emoji}
              onChange={(e) => set(items.map((x, k) => (k === i ? { ...x, emoji: e.target.value } : x)))}
            />
            <input
              className="input flex-1 !py-1.5 text-sm font-semibold"
              value={it.label}
              placeholder={ex.tileNamePh}
              onChange={(e) => set(items.map((x, k) => (k === i ? { ...x, label: e.target.value } : x)))}
            />
            <button
              type="button"
              className="w-8 h-8 rounded-full bg-cream-200 hover:bg-cran-600 hover:text-white text-ink text-xs font-bold shrink-0"
              onClick={() => set(items.filter((_, k) => k !== i))}
              aria-label="Delete"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MostLikelyEditor({ data, onChange }: { data: MostLikelyData; onChange: (d: MostLikelyData) => void }) {
  const [lang] = useLang();
  const ex = tx(lang);
  const prompts = data.prompts || [];
  const set = (list: MostLikelyData["prompts"]) => onChange({ prompts: list });
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-cream-200/85 text-sm">
          {ex.promptsInfo.replace("{n}", String(prompts.length))}
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-gold text-sm" onClick={() => set([...prompts, { text: "", time: 30 }])}>
            {ex.addPrompt}
          </button>
          <button
            type="button"
            className="btn btn-cran text-sm"
            onClick={() => {
              const seen = new Set(prompts.map((p) => p.text.toLowerCase()));
              const fresh = (generateLocalizedGameData(lang, "mostlikely", "mix", 20) as MostLikelyData).prompts
                .filter((p) => !seen.has(p.text.toLowerCase()))
                .slice(0, 5);
              set([...prompts, ...fresh]);
            }}
          >
            {ex.genMore.replace("{n}", "5")}
          </button>
        </div>
      </div>
      <div className="space-y-3">
        {prompts.map((p, i) => (
          <div key={i} className="card p-4 flex items-center gap-3">
            <span className="font-block text-cran-600 w-7">#{i + 1}</span>
            <input
              className="input flex-1 font-serif text-lg"
              value={p.text}
              onChange={(e) => set(prompts.map((x, k) => (k === i ? { ...x, text: e.target.value } : x)))}
            />
            <button
              type="button"
              className="w-9 h-9 rounded-full bg-cream-200 hover:bg-cran-600 hover:text-white text-ink font-bold shrink-0"
              onClick={() => set(prompts.filter((_, k) => k !== i))}
              aria-label="Delete"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ImpostorEditor({ data, onChange }: { data: ImpostorData; onChange: (d: ImpostorData) => void }) {
  const [lang] = useLang();
  const ex = tx(lang);
  const words = data.words || [];
  const set = (list: ImpostorData["words"]) => onChange({ words: list });
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-cream-200/85 text-sm">
          {ex.wordsInfo.replace("{n}", String(words.length))}
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-gold text-sm" onClick={() => set([...words, { word: "", category: "" }])}>
            {ex.addWord}
          </button>
          <button
            type="button"
            className="btn btn-cran text-sm"
            onClick={() => {
              const seen = new Set(words.map((w) => w.word.toLowerCase()));
              const fresh = (generateLocalizedGameData(lang, "impostor", "mix", 20) as ImpostorData).words
                .filter((w) => !seen.has(w.word.toLowerCase()))
                .slice(0, 5);
              set([...words, ...fresh]);
            }}
          >
            {ex.genMore.replace("{n}", "5")}
          </button>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {words.map((w, i) => (
          <div key={i} className="card p-4 flex items-center gap-2">
            <input
              className="input flex-1 font-serif font-semibold"
              value={w.word}
              placeholder={ex.secretWordPh}
              onChange={(e) => set(words.map((x, k) => (k === i ? { ...x, word: e.target.value } : x)))}
            />
            <input
              className="input !w-36 text-sm"
              value={w.category}
              placeholder={ex.categoryPh}
              onChange={(e) => set(words.map((x, k) => (k === i ? { ...x, category: e.target.value } : x)))}
            />
            <button
              type="button"
              className="w-8 h-8 rounded-full bg-cream-200 hover:bg-cran-600 hover:text-white text-ink text-xs font-bold shrink-0"
              onClick={() => set(words.filter((_, k) => k !== i))}
              aria-label="Delete"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WheelEditor({ data, onChange }: { data: WheelData; onChange: (d: WheelData) => void }) {
  const [lang] = useLang();
  const ex = tx(lang);
  const puzzles = data.puzzles || [];
  const set = (list: WheelData["puzzles"]) => onChange({ puzzles: list });
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-cream-200/85 text-sm">
          {ex.puzzlesInfo.replace("{n}", String(puzzles.length))}
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-gold text-sm" onClick={() => set([...puzzles, { phrase: "", category: "" }])}>
            {ex.addPuzzle}
          </button>
          <button
            type="button"
            className="btn btn-cran text-sm"
            onClick={() => {
              const seen = new Set(puzzles.map((p) => p.phrase.toLowerCase()));
              const fresh = (generateLocalizedGameData(lang, "wheel", "mix", 16) as WheelData).puzzles
                .filter((p) => !seen.has(p.phrase.toLowerCase()))
                .slice(0, 4);
              set([...puzzles, ...fresh]);
            }}
          >
            {ex.genMore.replace("{n}", "4")}
          </button>
        </div>
      </div>
      <div className="space-y-3">
        {puzzles.map((p, i) => (
          <div key={i} className="card p-4 flex flex-wrap items-center gap-3">
            <span className="font-block text-cran-600 w-7">#{i + 1}</span>
            <input
              className="input flex-1 min-w-48 font-mono font-bold uppercase tracking-wider"
              value={p.phrase}
              placeholder="JINGLE ALL THE WAY"
              onChange={(e) => set(puzzles.map((x, k) => (k === i ? { ...x, phrase: e.target.value.toUpperCase() } : x)))}
            />
            <input
              className="input !w-44 text-sm"
              value={p.category}
              placeholder={ex.categoryPh}
              onChange={(e) => set(puzzles.map((x, k) => (k === i ? { ...x, category: e.target.value } : x)))}
            />
            <button
              type="button"
              className="w-9 h-9 rounded-full bg-cream-200 hover:bg-cran-600 hover:text-white text-ink font-bold shrink-0"
              onClick={() => set(puzzles.filter((_, k) => k !== i))}
              aria-label="Delete"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PriceEditor({ data, onChange }: { data: PriceData; onChange: (d: PriceData) => void }) {
  const [lang] = useLang();
  const ex = tx(lang);
  const items = data.items || [];
  const set = (list: PriceData["items"]) => onChange({ items: list });
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-cream-200/85 text-sm">
          {ex.priceInfo.replace("{n}", String(items.length))}
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-gold text-sm" onClick={() => set([...items, { emoji: "🎁", name: "", price: 25, hint: "" }])}>
            {ex.addItem}
          </button>
          <button
            type="button"
            className="btn btn-cran text-sm"
            onClick={() => {
              const seen = new Set(items.map((x) => x.name.toLowerCase()));
              const fresh = (generateLocalizedGameData(lang, "price", "mix", 20) as PriceData).items
                .filter((x) => !seen.has(x.name.toLowerCase()))
                .slice(0, 5);
              set([...items, ...fresh]);
            }}
          >
            {ex.genMore.replace("{n}", "5")}
          </button>
        </div>
      </div>
      <div className="space-y-3">
        {items.map((it, i) => (
          <div key={i} className="card p-4 grid sm:grid-cols-[4rem_1fr_7rem_auto] gap-3 items-center">
            <input
              className="input text-center text-2xl !px-1"
              value={it.emoji}
              onChange={(e) => set(items.map((x, k) => (k === i ? { ...x, emoji: e.target.value } : x)))}
            />
            <div className="space-y-1.5">
              <input
                className="input font-serif font-semibold"
                value={it.name}
                placeholder={ex.productNamePh}
                onChange={(e) => set(items.map((x, k) => (k === i ? { ...x, name: e.target.value } : x)))}
              />
              <input
                className="input !py-1 text-xs"
                value={it.hint || ""}
                placeholder={ex.hintPh}
                onChange={(e) => set(items.map((x, k) => (k === i ? { ...x, hint: e.target.value } : x)))}
              />
            </div>
            <label className="relative block">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-ink/60">$</span>
              <input
                type="number"
                min={1}
                className="input !pl-7 font-block text-lg"
                value={it.price}
                onChange={(e) => set(items.map((x, k) => (k === i ? { ...x, price: Number(e.target.value) || 0 } : x)))}
              />
            </label>
            <button
              type="button"
              className="w-9 h-9 rounded-full bg-cream-200 hover:bg-cran-600 hover:text-white text-ink font-bold shrink-0"
              onClick={() => set(items.filter((_, k) => k !== i))}
              aria-label="Delete"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
