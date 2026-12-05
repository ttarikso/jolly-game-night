import type {
  Format,
  GameData,
  McData,
  BoardData,
  TopData,
  BuzzerData,
  BingoData,
  MostLikelyData,
  ImpostorData,
  WheelData,
  PriceData,
} from "./types";

const str = (v: unknown, max = 500) => String(v ?? "").slice(0, max);
const num = (v: unknown, d: number, lo: number, hi: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, Math.round(n))) : d;
};
const arr = (v: unknown, max: number) => (Array.isArray(v) ? v.slice(0, max) : []);

/** Clean user-submitted game data so the stored JSON always has the expected shape. */
export function cleanData(format: Format, raw: unknown): GameData {
  const r = (raw || {}) as Record<string, unknown>;
  if (format === "mc") {
    const d: McData = {
      questions: arr(r.questions, 500).map((x) => {
        const q = x as Record<string, unknown>;
        const options = arr(q.options, 4).map((o) => str(o, 160));
        while (options.length < 2) options.push("");
        return { q: str(q.q), options, correct: num(q.correct, 0, 0, options.length - 1), time: num(q.time, 20, 5, 120), note: str(q.note, 300) };
      }),
    };
    return d;
  }
  if (format === "board") {
    const f = r.final as Record<string, unknown> | null | undefined;
    const d: BoardData = {
      categories: arr(r.categories, 8).map((c) => {
        const cc = c as Record<string, unknown>;
        return { name: str(cc.name, 60), questions: arr(cc.questions, 10).map((x) => { const q = x as Record<string, unknown>; return { value: num(q.value, 100, 0, 100000), q: str(q.q), a: str(q.a, 300) }; }) };
      }),
      final: f && (f.q || f.a) ? { q: str(f.q), a: str(f.a, 300) } : null,
    };
    return d;
  }
  if (format === "top") {
    const d: TopData = {
      rounds: arr(r.rounds, 200).map((x) => {
        const q = x as Record<string, unknown>;
        return { q: str(q.q), answers: arr(q.answers, 10).map((a) => { const aa = a as Record<string, unknown>; return { text: str(aa.text, 80), points: num(aa.points, 10, 0, 1000) }; }) };
      }),
    };
    return d;
  }
  if (format === "bingo") {
    const d: BingoData = {
      items: arr(r.items, 80).map((x) => {
        const it = x as Record<string, unknown>;
        return { label: str(it.label, 40), emoji: str(it.emoji, 12) || "🎄" };
      }),
    };
    return d;
  }
  if (format === "mostlikely") {
    const d: MostLikelyData = {
      prompts: arr(r.prompts, 200).map((x) => {
        const p = x as Record<string, unknown>;
        return { text: str(p.text, 240), time: num(p.time, 30, 10, 120) };
      }),
    };
    return d;
  }
  if (format === "impostor") {
    const d: ImpostorData = {
      words: arr(r.words, 200).map((x) => {
        const w = x as Record<string, unknown>;
        return { word: str(w.word, 80), category: str(w.category, 60) || "Christmas" };
      }),
    };
    return d;
  }
  if (format === "wheel") {
    const d: WheelData = {
      puzzles: arr(r.puzzles, 200).map((x) => {
        const p = x as Record<string, unknown>;
        return { phrase: str(p.phrase, 80).toUpperCase(), category: str(p.category, 60) || "Holiday Phrase" };
      }),
    };
    return d;
  }
  if (format === "price") {
    const d: PriceData = {
      items: arr(r.items, 200).map((x) => {
        const it = x as Record<string, unknown>;
        const priceVal = Number(it.price);
        return {
          name: str(it.name, 120),
          emoji: str(it.emoji, 12) || "🎁",
          price: Number.isFinite(priceVal) ? Math.max(1, Math.min(100000, Math.round(priceVal * 100) / 100)) : 25,
          hint: str(it.hint, 160),
        };
      }),
    };
    return d;
  }
  const d: BuzzerData = {
    questions: arr(r.questions, 500).map((x) => {
      const q = x as Record<string, unknown>;
      return { q: str(q.q), a: str(q.a, 300), hint: str(q.hint, 200), big: !!q.big, points: num(q.points, 100, 0, 100000) };
    }),
  };
  return d;
}

export const FORMATS: Format[] = [
  "mc",
  "board",
  "top",
  "buzzer",
  "bingo",
  "mostlikely",
  "impostor",
  "wheel",
  "price",
];
