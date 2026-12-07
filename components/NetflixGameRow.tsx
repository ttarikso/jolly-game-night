"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import {
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiPlayFill,
  RiShoppingBag3Line,
  RiKey2Line,
  RiSmartphoneLine,
} from "@remixicon/react";
import { BRAND } from "@/lib/brand";
import { t, useLang } from "@/lib/i18n";
import { tx } from "@/lib/i18n-extra";
import type { Format } from "@/lib/types";

interface GameCard {
  id: Format;
  title: string;
  shortTitle: string;
  image: string;
  panelBg: string;
  meta: string[];
  desc: string;
  preview: React.ReactNode;
}

const GAMES: GameCard[] = [
  {
    id: "bingo",
    title: "Live Christmas Bingo",
    shortTitle: "Live Bingo",
    image: "/games/bingo.webp",
    panelBg: "#8B1C2E",
    meta: ["Unique 5×5 Cards", "2–100+ Players", "All Ages", "Phone + TV"],
    desc: "Every guest automatically receives a unique 5×5 Christmas Bingo card on their phone. Draw holiday tiles on the big screen — first 5-in-a-row taps CALL BINGO with instant verification.",
    preview: (
      <div className="space-y-1.5">
        <div className="grid grid-cols-5 gap-1 max-w-[175px] mx-auto">
          {["🎅","🎄","⛄","🍪","🎁","🧦","🦌","⭐","❄️","🔔","🕯️","🧣","⭐","☕","🧝","🐧","🔥","🎀","🧥","🚂","👼","🌿","🎻","✨","🍬"].map((em, i) => (
            <div
              key={i}
              className={`h-6 sm:h-7 rounded grid place-items-center text-[11px] leading-none ${
                [0, 6, 12, 18, 24].includes(i)
                  ? "bg-gold-400 text-ink ring-1 ring-white font-bold"
                  : "bg-cream-50 text-pine-900"
              }`}
            >
              {em}
            </div>
          ))}
        </div>
        <div className="rounded-lg bg-gold-400 text-ink text-center py-1 text-[10px] font-extrabold max-w-[175px] mx-auto">
          CALL BINGO!
        </div>
      </div>
    ),
  },
  {
    id: "board",
    title: "Christmas Jeopardy",
    shortTitle: "Jeopardy",
    image: "/games/board.webp",
    panelBg: "#173782",
    meta: ["5×5 Category Grid", "Teams or Solo", "Final Wager", "Phone Buzzers"],
    desc: "Classic 5×5 holiday quiz board with categories from 100 to 500 points. Teams pick tiles on TV, slam their phone buzzers to answer, and risk points in Final Wager.",
    preview: (
      <div className="grid grid-cols-4 gap-1 text-center">
        {["MOVIES", "SONGS", "SANTA", "FOOD"].map((c) => (
          <div key={c} className="bg-cran-600 text-white text-[8px] sm:text-[9px] font-extrabold py-1 px-0.5 rounded truncate">
            {c}
          </div>
        ))}
        {[100,100,100,100,200,200,200,200,300,300,300,300].map((v, i) => (
          <div
            key={i}
            className={`py-1.5 sm:py-2 rounded font-block text-[11px] sm:text-xs ${
              i === 5 ? "bg-gold-400 text-ink" : "bg-white/15 text-cream-50"
            }`}
          >
            {v}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "top",
    title: "Christmas Family Feud",
    shortTitle: "Family Feud",
    image: "/games/top.webp",
    panelBg: "#115C44",
    meta: ["Team Showdown", "Survey Board", "3 Strikes", "Face-Off Buzzer"],
    desc: "Two teams face off to guess the most popular Christmas survey answers before getting three red strikes. Flip tiles live on TV and bank points for your team.",
    preview: (
      <div className="space-y-1.5">
        <div className="rounded-lg bg-cran-600 text-white px-3 py-2 flex justify-between text-xs font-bold">
          <span>1. Open Presents</span><span className="bg-white text-cran-700 px-1.5 rounded font-block">45</span>
        </div>
        <div className="rounded-lg bg-cran-600 text-white px-3 py-2 flex justify-between text-xs font-bold">
          <span>2. Big Breakfast</span><span className="bg-white text-cran-700 px-1.5 rounded font-block">24</span>
        </div>
        <div className="rounded-lg bg-white/15 text-white/80 py-1.5 text-center text-xs font-block">3</div>
        <div className="flex justify-center gap-1.5 pt-0.5">
          <span className="w-6 h-6 rounded bg-cran-600 text-white grid place-items-center font-block text-xs">✕</span>
          <span className="w-6 h-6 rounded bg-white/15 text-white/40 grid place-items-center font-block text-xs">✕</span>
          <span className="w-6 h-6 rounded bg-white/15 text-white/40 grid place-items-center font-block text-xs">✕</span>
        </div>
      </div>
    ),
  },
  {
    id: "mostlikely",
    title: "Who's Most Likely To?",
    shortTitle: "Most Likely To",
    image: "/games/mostlikely.webp",
    panelBg: "#7D1E42",
    meta: ["Live Room Voting", "Real Player Names", "Office & Family", "Instant Laughs"],
    desc: "Funny holiday prompts appear on the TV while everyone votes for a real player in the room on their phone, revealing live percentage bars and the room winner.",
    preview: (
      <div className="space-y-2">
        <div className="rounded-xl bg-cream-50 text-pine-900 p-2.5 text-center font-serif text-xs">
          &ldquo;Most likely to peek at presents early?&rdquo;
        </div>
        <div className="rounded-lg bg-gold-400 text-ink px-3 py-1.5 flex justify-between text-xs font-extrabold">
          <span>👑 Uncle Mike</span><span>64%</span>
        </div>
        <div className="rounded-lg bg-white/15 text-white px-3 py-1.5 flex justify-between text-xs font-semibold">
          <span>2. Sarah</span><span>24%</span>
        </div>
      </div>
    ),
  },
  {
    id: "impostor",
    title: "Secret Grinch",
    shortTitle: "Secret Grinch",
    image: "/games/impostor.webp",
    panelBg: "#1A6136",
    meta: ["Hidden Role", "Secret Phone Cards", "3–30+ Players", "Clue & Vote"],
    desc: "Everyone gets the same secret Christmas word on their phone except 1 hidden impostor. Give clever 1-word clues out loud and vote to unmask who doesn't know the word.",
    preview: (
      <div className="grid grid-cols-2 gap-2 text-center">
        <div className="rounded-xl bg-white/15 border border-white/25 p-3">
          <div className="text-2xl">🎄</div>
          <p className="text-[9px] uppercase text-gold-300 font-bold mt-1">Secret Word</p>
          <p className="font-display text-xs text-white mt-0.5">Gingerbread</p>
        </div>
        <div className="rounded-xl bg-cran-600 border border-gold-400 p-3">
          <div className="text-2xl">🎭</div>
          <p className="text-[9px] uppercase text-gold-300 font-bold mt-1">Hidden Role</p>
          <p className="font-display text-xs text-white mt-0.5">IMPOSTOR</p>
        </div>
      </div>
    ),
  },
  {
    id: "wheel",
    title: "Holiday Wheel",
    shortTitle: "Holiday Wheel",
    image: "/games/wheel.webp",
    panelBg: "#0F6369",
    meta: ["Spinning Wheel", "Letter Board", "Coal & Freeze", "Solve Buzzers"],
    desc: "Spin the Christmas wheel for up to 1,000 points, call letters to reveal the hidden holiday phrase on the big screen, and hit your phone buzzer to solve.",
    preview: (
      <div className="space-y-3 text-center">
        <div className="flex justify-center gap-x-3 gap-y-1.5 flex-wrap">
          {["JINGLE", "BELLS"].map((word) => (
            <div key={word} className="flex gap-1">
              {word.split("").map((ch, i) => (
                <span
                  key={i}
                  className={`w-5 h-7 rounded grid place-items-center font-block text-xs ${
                    ["J", "N", "G", "L", "E", "B", "S"].includes(ch)
                      ? "bg-cream-50 text-pine-900"
                      : "bg-white/20 text-transparent"
                  }`}
                >
                  {ch}
                </span>
              ))}
            </div>
          ))}
        </div>
        <span className="inline-block bg-gold-400 text-ink font-block text-xs px-4 py-1 rounded-full">
          Spun: 500 PTS
        </span>
      </div>
    ),
  },
  {
    id: "price",
    title: "Christmas Price is Right",
    shortTitle: "Price is Right",
    image: "/games/price.webp",
    panelBg: "#A64B14",
    meta: ["Guess the Price", "Real Holiday Gifts", "Closest Wins", "Phone Keypad"],
    desc: "Holiday gifts, decor, and classic toys appear on TV while players lock in their dollar guess on their phone. Closest without going over wins the round.",
    preview: (
      <div className="rounded-xl bg-cream-50 text-pine-900 p-3.5 text-center space-y-1.5">
        <div className="font-serif text-xs font-bold">Electric Christmas Train Set</div>
        <div className="inline-block bg-cran-600 text-white font-block text-2xl px-4 py-1 rounded-lg">$68</div>
        <div className="text-[11px] font-bold text-pine-700">Your guess: $65 · Winner!</div>
      </div>
    ),
  },
  {
    id: "mc",
    title: "Christmas Trivia Quiz",
    shortTitle: "Trivia Quiz",
    image: "/games/mc.webp",
    panelBg: "#155740",
    meta: ["4 Choices", "True or False", "Would You Rather", "Speed Bonus"],
    desc: "Fast-paced Christmas trivia with countdown timers and speed bonuses. Includes Classic Trivia, True or False, Would You Rather, and Holiday Polls.",
    preview: (
      <div className="space-y-2">
        <div className="rounded-xl bg-cream-50 text-pine-900 p-2.5 text-center font-serif text-xs">
          In &lsquo;Home Alone&rsquo;, where do the McCallisters fly?
        </div>
        <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold text-white">
          <div className="rounded-lg bg-white/15 py-1.5 px-2">London</div>
          <div className="rounded-lg bg-gold-400 text-ink py-1.5 px-2">Paris ✓</div>
          <div className="rounded-lg bg-white/15 py-1.5 px-2">Rome</div>
          <div className="rounded-lg bg-white/15 py-1.5 px-2">New York</div>
        </div>
      </div>
    ),
  },
  {
    id: "buzzer",
    title: "Emoji & Song Buzzer",
    shortTitle: "Speed Buzzer",
    image: "/games/buzzer.webp",
    panelBg: "#4B2B8E",
    meta: ["Emoji Movies", "Emoji Songs", "Finish the Lyric", "Holiday Riddles"],
    desc: "Giant emojis, carol lyrics, and riddles flash on the big screen while phones transform into giant red buzzers — first to buzz answers out loud.",
    preview: (
      <div className="rounded-xl bg-cream-50 text-pine-900 p-3.5 text-center space-y-1.5">
        <div className="text-2xl">🚂 🎫 ☕ 🔔 🎅</div>
        <div className="text-[10px] font-bold uppercase text-cran-600">Emoji Christmas Movie</div>
        <div className="inline-block bg-pine-800 text-gold-300 text-xs font-bold px-3 py-0.5 rounded">
          The Polar Express
        </div>
      </div>
    ),
  },
];

const PACKS_ROW = [
  { title: "Emoji Movies", sub: "Speed Buzzer", img: "/games/buzzer.webp", mode: "buzzer" },
  { title: "Finish the Lyric", sub: "Sing-Along", img: "/games/top.webp", mode: "buzzer" },
  { title: "True or False", sub: "50/50 Quiz", img: "/games/mc.webp", mode: "mc" },
  { title: "Would You Rather", sub: "Icebreaker", img: "/games/mostlikely.webp", mode: "mc" },
  { title: "Holiday Riddles", sub: "Mystery Clues", img: "/games/impostor.webp", mode: "buzzer" },
  { title: "World Traditions", sub: "Global Trivia", img: "/games/board.webp", mode: "mc" },
];

export function NetflixGameRow() {
  const [lang] = useLang();
  const tr = t(lang);
  const ex = tx(lang);
  const [activeIdx, setActiveIdx] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const cur = GAMES[activeIdx];

  function selectCard(i: number) {
    setActiveIdx(i);
    // Gently nudge into view only if partially off-screen — never jarring
    requestAnimationFrame(() => {
      const el = cardRefs.current[i];
      const rail = railRef.current;
      if (!el || !rail) return;
      const elLeft = el.offsetLeft;
      const elRight = elLeft + el.offsetWidth;
      const viewLeft = rail.scrollLeft;
      const viewRight = viewLeft + rail.clientWidth;
      if (elLeft < viewLeft + 8) {
        rail.scrollTo({ left: Math.max(0, elLeft - 12), behavior: "smooth" });
      } else if (elRight > viewRight - 8) {
        rail.scrollTo({ left: elLeft - 24, behavior: "smooth" });
      }
    });
  }

  const step = (dir: number) => selectCard((activeIdx + dir + GAMES.length) % GAMES.length);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 pt-6 pb-16">
      {/* SECTION HEADER */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <h1 className="font-display text-lg sm:text-xl text-cream-50 tracking-tight">
            {tr.homeTitle}
          </h1>
          <span className="text-xs font-semibold text-cream-200/70">
            {tr.homeHint}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs font-bold text-cream-200/65 tabular-nums whitespace-nowrap mr-1">
            {String(activeIdx + 1).padStart(2, "0")} / {String(GAMES.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label="Previous game"
            onClick={() => step(-1)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white grid place-items-center transition"
          >
            <RiArrowLeftSLine className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Next game"
            onClick={() => step(1)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white grid place-items-center transition"
          >
            <RiArrowRightSLine className="size-4" />
          </button>
        </div>
      </div>

      {/* CLEAN BRIGHT NETFLIX-STYLE SIDE-BY-SIDE POSTER ROW */}
      <div
        ref={railRef}
        className="flex items-stretch gap-3.5 overflow-x-auto pb-2 pt-1 px-0.5 [scrollbar-width:none]"
      >
        {GAMES.map((g, i) => {
          const active = i === activeIdx;
          return (
            <button
              key={g.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              type="button"
              onClick={() => selectCard(i)}
              style={{ backgroundColor: g.panelBg, contain: "layout style paint" }}
              className={`relative shrink-0 rounded-2xl overflow-hidden text-left transition-[width,box-shadow] duration-300 ease-out h-[280px] sm:h-[310px] ${
                active
                  ? "w-[340px] sm:w-[560px] lg:w-[620px] ring-2 ring-white shadow-[0_12px_32px_rgba(0,0,0,0.38)]"
                  : "w-[175px] sm:w-[205px] ring-1 ring-white/20 hover:ring-white/60 shadow-md"
              }`}
            >
              {active ? (
                /* EXPANDED CARD: BRIGHT SEEDREAM 5.5 ARTWORK ON LEFT + CLEAN GAME PANEL ON RIGHT */
                <div className="grid grid-cols-[46%_54%] sm:grid-cols-[48%_52%] h-full w-full">
                  <div className="relative h-full w-full overflow-hidden">
                    <img
                      src={g.image}
                      alt={g.title}
                      decoding="async"
                      fetchPriority={i < 3 ? "high" : "auto"}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4 sm:p-5 flex flex-col justify-between h-full">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-300">
                        {tr.liveTvPhone}
                      </span>
                      <h2 className="font-display text-xl sm:text-2xl text-white leading-tight mt-0.5">
                        {ex.games[g.id]?.title || g.title}
                      </h2>
                    </div>
                    <div className="my-auto pt-2">{g.preview}</div>
                  </div>
                </div>
              ) : (
                /* VERTICAL POSTER CARD: FULL-BRIGHTNESS SEEDREAM 5.5 ARTWORK + CLEAN TITLE STRIP */
                <div className="relative h-full w-full">
                  <img
                    src={g.image}
                    alt={g.title}
                    decoding="async"
                    loading={i > 4 ? "lazy" : "eager"}
                    fetchPriority={i < 3 ? "high" : "auto"}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  {/* Light clean bottom strip only behind the title so artwork stays 100% bright */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent pt-10 pb-3.5 px-3.5">
                    <span className="block font-display text-lg sm:text-xl text-white leading-tight drop-shadow">
                      {ex.games[g.id]?.short || g.shortTitle}
                    </span>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* CLEAN DETAILS & SINGLE BUY ON ETSY BUTTON UNDER ACTIVE CARD */}
      <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-white/10 pb-8">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-bold text-cream-50">
            {cur.meta.map((m, idx) => (
              <span key={m} className="inline-flex items-center gap-2.5">
                {idx > 0 && <span className="text-gold-400">•</span>}
                <span>{m}</span>
              </span>
            ))}
          </div>
          <p className="mt-2 text-sm sm:text-base text-cream-100/85 leading-relaxed">
            {ex.games[cur.id]?.desc || cur.desc}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={BRAND.etsy}
            target="_blank"
            rel="noreferrer"
            style={{ backgroundColor: "#F1641E", color: "#FFFFFF" }}
            className="btn text-sm sm:text-base font-extrabold px-7 py-3 shadow-lg hover:brightness-110"
          >
            <RiShoppingBag3Line className="size-5" /> {tr.buyOnEtsy}
          </a>
          <Link
            href={`/demo?mode=${cur.id}`}
            className="btn bg-white text-pine-950 hover:bg-gold-300 text-sm sm:text-base font-extrabold px-6 py-3 shadow-md"
          >
            <RiPlayFill className="size-5" /> {ex.games[cur.id]?.short || cur.shortTitle} · {tr.tryDemo}
          </Link>
        </div>
      </div>

      {/* SECOND ROW: INCLUDED READY PACKS WITH BRIGHT ARTWORK */}
      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
          <h2 className="font-display text-base sm:text-lg text-cream-50">
            {tr.includedPacks}
          </h2>
          <div className="flex flex-wrap items-center gap-4 text-xs text-cream-100/80">
            <Link href="/redeem" className="inline-flex items-center gap-1 hover:text-gold-300 transition font-semibold">
              <RiKey2Line className="size-3.5 text-gold-300" /> {tr.activateEtsyOrder}
            </Link>
            <Link href="/join" className="inline-flex items-center gap-1 hover:text-gold-300 transition font-semibold">
              <RiSmartphoneLine className="size-3.5 text-gold-300" /> {tr.joinWithPin}
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {PACKS_ROW.map((p) => (
            <Link
              key={p.title}
              href={`/demo?mode=${p.mode}`}
              className="group relative rounded-xl overflow-hidden h-36 ring-1 ring-white/15 hover:ring-gold-400 transition shadow-md"
            >
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pt-8 pb-2.5 px-3">
                <div className="font-serif text-sm font-bold text-white leading-tight">{p.title}</div>
                <div className="text-[11px] text-gold-300 font-semibold">{p.sub}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
