import type { Format, GameData } from "../types";
import type { Lang } from "../i18n-data";
import { generateFullGameData } from "../generator";
import { ES_PACK, type LocalizedPack } from "./es";
import { DE_PACK } from "./de";
import { FR_PACK } from "./fr";
import { TR_PACK } from "./tr";

const PACKS: Partial<Record<Lang, LocalizedPack>> = {
  es: ES_PACK,
  de: DE_PACK,
  fr: FR_PACK,
  tr: TR_PACK,
};

function shuffle<T>(arr: T[]): T[] {
  const c = arr.slice();
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

export function generateLocalizedGameData(
  lang: Lang,
  format: Format,
  topic: string,
  count: number
): GameData {
  const pack = PACKS[lang];
  if (!pack || lang === "en") {
    return generateFullGameData(format, topic, count);
  }

  if (format === "bingo") {
    return { items: shuffle(pack.bingo).slice(0, Math.max(24, Math.min(pack.bingo.length, count))) };
  }
  if (format === "mostlikely") {
    return { prompts: shuffle(pack.mostLikely).slice(0, Math.min(pack.mostLikely.length, count)).map((p) => ({ ...p, time: 30 })) };
  }
  if (format === "impostor") {
    return { words: shuffle(pack.impostor).slice(0, Math.min(pack.impostor.length, count)) };
  }
  if (format === "wheel") {
    return { puzzles: shuffle(pack.wheel).slice(0, Math.min(pack.wheel.length, count)) };
  }
  if (format === "price") {
    return { items: shuffle(pack.price).slice(0, Math.min(pack.price.length, count)) };
  }
  if (format === "board") {
    return {
      categories: pack.boardCategories.slice(0, Math.min(5, Math.max(3, count))).map((c) => structuredClone(c)),
      final: structuredClone(pack.boardFinal),
    };
  }
  if (format === "top") {
    return { rounds: shuffle(pack.topRounds).slice(0, Math.min(pack.topRounds.length, count)).map((r) => structuredClone(r)) };
  }
  if (format === "buzzer") {
    const exact = topic === "mix" ? pack.buzzer : pack.buzzer.filter((x) => x.topic === topic);
    const pool = exact.length >= count ? exact : [...shuffle(exact), ...shuffle(pack.buzzer.filter((x) => !exact.includes(x)))];
    return {
      questions: pool.slice(0, Math.min(pool.length, count)).map((raw) => ({
        q: raw.q,
        a: raw.a,
        hint: raw.hint || "",
        big: !!raw.big,
        points: raw.points ?? 100,
      })),
    };
  }

  // mc (Trivia Quiz)
  const exact =
    topic === "mix"
      ? pack.mc.filter((x) => x.topic !== "truefalse" && x.topic !== "would_you_rather")
      : pack.mc.filter((x) => x.topic === topic);
  const rest = pack.mc.filter((x) => !exact.includes(x) && x.topic !== "truefalse" && x.topic !== "would_you_rather");
  const pool = exact.length >= count ? shuffle(exact) : [...shuffle(exact), ...shuffle(rest)];
  return {
    questions: pool.slice(0, Math.min(pool.length, count)).map((raw) => {
      const tfLabels: Record<Lang, [string, string]> = {
        en: ["TRUE", "FALSE"],
        es: ["VERDADERO", "FALSO"],
        de: ["WAHR", "FALSCH"],
        fr: ["VRAI", "FAUX"],
        tr: ["DOĞRU", "YANLIŞ"],
      };
      if (raw.topic === "truefalse") {
        const [tLbl, fLbl] = tfLabels[lang];
        const opts = [tLbl, fLbl];
        return {
          q: raw.q,
          options: opts,
          correct: raw.right === "TRUE" ? 0 : 1,
          time: raw.time || 15,
          note: raw.note || "",
        };
      }
      const opts = shuffle([raw.right, ...raw.wrongs]);
      return {
        q: raw.q,
        options: opts,
        correct: opts.indexOf(raw.right),
        time: raw.time || 20,
        note: raw.note || "",
      };
    }),
  };
}
