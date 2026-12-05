"use client";
import type { BingoData, MostLikelyData, ImpostorData, WheelData, PriceData } from "@/lib/types";
import {
  generateBingoItems,
  generateMostLikelyPrompts,
  generateImpostorWords,
  generateWheelPuzzles,
  generatePriceItems,
} from "@/lib/new-games-data";

export function BingoEditor({ data, onChange }: { data: BingoData; onChange: (d: BingoData) => void }) {
  const items = data.items || [];
  const set = (list: BingoData["items"]) => onChange({ items: list });
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-cream-200/85 text-sm">
          {items.length} Bingo tiles · At least 24 needed so every phone gets a unique 5×5 card.
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-gold text-sm" onClick={() => set([...items, { emoji: "🎄", label: "" }])}>
            + Add tile
          </button>
          <button type="button" className="btn btn-ghost text-sm" onClick={() => set(generateBingoItems(32))}>
            🎲 Reset to 32 Holiday Tiles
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
              placeholder="Tile name"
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
  const prompts = data.prompts || [];
  const set = (list: MostLikelyData["prompts"]) => onChange({ prompts: list });
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-cream-200/85 text-sm">
          {prompts.length} prompts · Everyone votes for a player in the room on their phone!
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-gold text-sm" onClick={() => set([...prompts, { text: "Who is most likely to…", time: 30 }])}>
            + Add prompt
          </button>
          <button
            type="button"
            className="btn btn-cran text-sm"
            onClick={() => set([...prompts, ...generateMostLikelyPrompts(5, prompts.map((p) => p.text))])}
          >
            ✨ + Generate 5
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
  const words = data.words || [];
  const set = (list: ImpostorData["words"]) => onChange({ words: list });
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-cream-200/85 text-sm">
          {words.length} secret words · All players see the word except 1 hidden Secret Grinch!
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-gold text-sm" onClick={() => set([...words, { word: "", category: "Christmas" }])}>
            + Add word
          </button>
          <button
            type="button"
            className="btn btn-cran text-sm"
            onClick={() => set([...words, ...generateImpostorWords(5, words.map((w) => w.word))])}
          >
            ✨ + Generate 5
          </button>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {words.map((w, i) => (
          <div key={i} className="card p-4 flex items-center gap-2">
            <input
              className="input flex-1 font-serif font-semibold"
              value={w.word}
              placeholder="Secret word"
              onChange={(e) => set(words.map((x, k) => (k === i ? { ...x, word: e.target.value } : x)))}
            />
            <input
              className="input !w-36 text-sm"
              value={w.category}
              placeholder="Category"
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
  const puzzles = data.puzzles || [];
  const set = (list: WheelData["puzzles"]) => onChange({ puzzles: list });
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-cream-200/85 text-sm">
          {puzzles.length} puzzles · Spin the Holiday Wheel, reveal letters, and solve the phrase!
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-gold text-sm" onClick={() => set([...puzzles, { phrase: "", category: "Holiday Phrase" }])}>
            + Add puzzle
          </button>
          <button
            type="button"
            className="btn btn-cran text-sm"
            onClick={() => set([...puzzles, ...generateWheelPuzzles(4, puzzles.map((p) => p.phrase))])}
          >
            ✨ + Generate 4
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
              placeholder="Category"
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
  const items = data.items || [];
  const set = (list: PriceData["items"]) => onChange({ items: list });
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-cream-200/85 text-sm">
          {items.length} holiday items · Players enter their price guess on their phone — closest wins!
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-gold text-sm" onClick={() => set([...items, { emoji: "🎁", name: "", price: 25, hint: "" }])}>
            + Add item
          </button>
          <button
            type="button"
            className="btn btn-cran text-sm"
            onClick={() => set([...items, ...generatePriceItems(5, items.map((x) => x.name))])}
          >
            ✨ + Generate 5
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
                placeholder="Product name"
                onChange={(e) => set(items.map((x, k) => (k === i ? { ...x, name: e.target.value } : x)))}
              />
              <input
                className="input !py-1 text-xs"
                value={it.hint || ""}
                placeholder="Short description / hint (optional)"
                onChange={(e) => set(items.map((x, k) => (k === i ? { ...x, hint: e.target.value } : x)))}
              />
            </div>
            <label className="block">
              <span className="label">Price ($)</span>
              <input
                type="number"
                className="input mt-0.5 font-mono font-bold"
                value={it.price}
                onChange={(e) => set(items.map((x, k) => (k === i ? { ...x, price: Number(e.target.value) } : x)))}
              />
            </label>
            <button
              type="button"
              className="w-9 h-9 rounded-full bg-cream-200 hover:bg-cran-600 hover:text-white text-ink font-bold"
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
