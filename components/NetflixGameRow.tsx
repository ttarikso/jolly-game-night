"use client";
import { useEffect, useRef, useState } from "react";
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
import type { Format } from "@/lib/types";

interface GameCard {
  id: Format;
  title: string;
  posterTop: string;
  posterMain: string;
  badge?: string;
  meta: string[];
  desc: string;
  gradient: string;
  posterArt: React.ReactNode;
  wideArt: React.ReactNode;
}

const GAMES: GameCard[] = [
  {
    id: "bingo",
    title: "Live Christmas Bingo",
    posterTop: "LIVE HOLIDAY",
    posterMain: "BINGO",
    badge: "NEW · #1",
    meta: ["Interactive Cards", "2–100+ Players", "All Ages", "Phone + TV"],
    desc: "Every guest automatically gets a unique 5×5 Christmas Bingo card on their phone. Draw tiles on the big screen — first 5-in-a-row hits CALL BINGO with instant verification.",
    gradient: "linear-gradient(155deg, #B81D33 0%, #6E0D1C 52%, #24040A 100%)",
    posterArt: (
      <div className="absolute inset-0 flex flex-col items-center justify-center pb-14 pointer-events-none">
        <div className="grid grid-cols-3 gap-1.5 opacity-90 rotate-[-4deg] scale-95">
          {["🎅", "🎄", "🦌", "🍪", "⭐", "⛄", "🎁", "🔔", "❄️"].map((e, i) => (
            <div
              key={i}
              className={`w-9 h-9 rounded-lg grid place-items-center text-lg shadow-lg ${
                i === 4 || i === 0 || i === 8
                  ? "bg-gold-400 text-ink ring-2 ring-white"
                  : "bg-white/15 backdrop-blur-sm border border-white/25"
              }`}
            >
              {e}
            </div>
          ))}
        </div>
      </div>
    ),
    wideArt: (
      <div className="absolute inset-0 flex items-center justify-end pr-6 sm:pr-10 pb-8 pointer-events-none">
        <div className="flex items-center gap-4">
          <div className="hidden sm:block rounded-2xl bg-black/45 border border-gold-400/40 p-4 text-center backdrop-blur-md shadow-2xl">
            <span className="text-[9px] uppercase tracking-widest text-gold-300 font-bold">Drawn Tile</span>
            <div className="text-5xl my-1">🦌</div>
            <div className="font-display text-lg text-white">Rudolph</div>
          </div>
          <div className="rounded-2xl bg-[#0D1E18]/90 border-2 border-white/30 p-2.5 shadow-2xl">
            <div className="grid grid-cols-5 gap-1">
              {["🎅","🎄","⛄","🍪","🎁","🧦","🦌","⭐","❄️","🔔","🕯️","🧣","⭐","☕","🧝","🐧","🔥","🎀","🧥","🚂","👼","🌿","🎻","✨","🍬"].map((em, i) => (
                <div
                  key={i}
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded grid place-items-center text-xs ${
                    [0, 6, 12, 18, 24].includes(i)
                      ? "bg-cran-600 text-white ring-1 ring-gold-400"
                      : "bg-cream-50/95 text-pine-900"
                  }`}
                >
                  {em}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "board",
    title: "Christmas Jeopardy",
    posterTop: "HOLIDAY",
    posterMain: "JEOPARDY",
    badge: "TOP PICK",
    meta: ["5×5 Category Grid", "Teams or Solo", "Final Wager", "Phone Buzzers"],
    desc: "Classic TV game-show board with 5 festive categories from 100 to 500 points. Teams pick tiles, race to slam their phone buzzers, and risk it all in Final Wager.",
    gradient: "linear-gradient(155deg, #1E44A8 0%, #102463 55%, #060D29 100%)",
    posterArt: (
      <div className="absolute inset-0 flex items-center justify-center pb-14 pointer-events-none">
        <div className="grid grid-cols-3 gap-1.5 w-32 rotate-[3deg]">
          {[100, 100, 100, 200, 200, 200, 300, 400, 500].map((v, i) => (
            <div
              key={i}
              className={`py-2 rounded text-center font-block text-xs border ${
                i === 4
                  ? "bg-gold-400 text-ink border-white shadow-lg"
                  : "bg-[#152E7A]/90 border-gold-400/35 text-gold-300"
              }`}
            >
              {v}
            </div>
          ))}
        </div>
      </div>
    ),
    wideArt: (
      <div className="absolute inset-0 flex items-center justify-end pr-6 sm:pr-10 pb-8 pointer-events-none">
        <div className="w-[270px] sm:w-[320px] rounded-2xl bg-[#09153D]/90 border border-gold-400/45 p-3 shadow-2xl backdrop-blur-md">
          <div className="grid grid-cols-4 gap-1.5 text-center">
            {["MOVIES", "SONGS", "SANTA", "FOOD"].map((c) => (
              <div key={c} className="bg-cran-600 text-white text-[9px] font-extrabold py-1.5 rounded">{c}</div>
            ))}
            {[100,100,100,100,200,200,200,200,300,300,300,300].map((v, i) => (
              <div
                key={i}
                className={`py-2 rounded font-block text-xs border ${
                  i === 5
                    ? "bg-gold-400 text-ink border-white"
                    : "bg-[#152C6E] border-white/15 text-gold-300"
                }`}
              >
                {v}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "top",
    title: "Christmas Family Feud",
    posterTop: "HOLIDAY",
    posterMain: "FAMILY FEUD",
    badge: "FAN FAVORITE",
    meta: ["Team Showdown", "Survey Board", "3 Red Strikes", "Face-Off Buzzer"],
    desc: "Guess the most popular Christmas survey answers before racking up three dramatic red strikes. Bank points for your team or steal the whole board!",
    gradient: "linear-gradient(155deg, #136B4E 0%, #093B2B 55%, #031710 100%)",
    posterArt: (
      <div className="absolute inset-0 flex flex-col items-center justify-center pb-14 px-4 gap-1.5 pointer-events-none">
        <div className="w-full rounded-lg bg-cran-600 text-white px-2.5 py-1.5 flex justify-between text-[10px] font-bold border border-gold-400/60 shadow">
          <span>1. PRESENTS</span><span className="text-gold-300">45</span>
        </div>
        <div className="w-full rounded-lg bg-white/15 text-white px-2.5 py-1.5 flex justify-between text-[10px] font-bold border border-white/20">
          <span>2. COCOA</span><span className="text-gold-300">24</span>
        </div>
        <div className="flex gap-1.5 mt-1">
          <span className="w-6 h-6 rounded bg-cran-600 text-white grid place-items-center font-block text-xs">✕</span>
          <span className="w-6 h-6 rounded bg-cran-600 text-white grid place-items-center font-block text-xs">✕</span>
          <span className="w-6 h-6 rounded bg-black/40 text-white/30 grid place-items-center font-block text-xs">✕</span>
        </div>
      </div>
    ),
    wideArt: (
      <div className="absolute inset-0 flex items-center justify-end pr-6 sm:pr-10 pb-8 pointer-events-none">
        <div className="w-[270px] sm:w-[310px] rounded-2xl bg-[#052118]/90 border border-gold-400/40 p-3.5 shadow-2xl space-y-1.5 backdrop-blur-md">
          <div className="flex justify-between text-[9px] font-bold text-gold-300 uppercase">
            <span>Top Survey Answers</span><span>Bank: 69</span>
          </div>
          <div className="rounded-lg bg-cran-600 text-white px-3 py-2 flex justify-between text-xs font-bold border border-white/25">
            <span>1. Open Presents</span><span className="bg-white text-cran-700 px-1.5 rounded font-block">45</span>
          </div>
          <div className="rounded-lg bg-cran-600 text-white px-3 py-2 flex justify-between text-xs font-bold border border-white/25">
            <span>2. Big Breakfast</span><span className="bg-white text-cran-700 px-1.5 rounded font-block">24</span>
          </div>
          <div className="rounded-lg bg-pine-800 text-white/50 py-1.5 text-center text-xs font-block border border-white/15">3</div>
        </div>
      </div>
    ),
  },
  {
    id: "mostlikely",
    title: "Who's Most Likely To?",
    posterTop: "PARTY VOTE",
    posterMain: "MOST LIKELY",
    badge: "NEW",
    meta: ["Live Room Voting", "Real Player Names", "Office & Family", "Instant Laughs"],
    desc: "Hilarious holiday prompts appear on TV while everyone votes for real players in the room on their phone — complete with live bar-chart reveals and avatar crowns!",
    gradient: "linear-gradient(155deg, #9C224A 0%, #571029 55%, #20040E 100%)",
    posterArt: (
      <div className="absolute inset-0 flex flex-col items-center justify-center pb-14 pointer-events-none">
        <div className="text-5xl drop-shadow-xl">👑</div>
        <div className="mt-2 px-3 py-1 rounded-full bg-white/15 border border-gold-400/50 text-[10px] font-bold text-gold-300">
          68% Voted Mike
        </div>
      </div>
    ),
    wideArt: (
      <div className="absolute inset-0 flex items-center justify-end pr-6 sm:pr-10 pb-8 pointer-events-none">
        <div className="w-[270px] sm:w-[310px] rounded-2xl bg-[#240611]/90 border border-white/20 p-3.5 shadow-2xl space-y-2 backdrop-blur-md">
          <div className="rounded-xl bg-cream-50 text-pine-900 p-2.5 text-center font-serif text-xs">
            &ldquo;Most likely to peek at presents early?&rdquo;
          </div>
          <div className="rounded-lg bg-cran-600 text-white px-3 py-1.5 flex justify-between text-xs font-bold border border-gold-400">
            <span>👑 Uncle Mike</span><span>64%</span>
          </div>
          <div className="rounded-lg bg-white/10 text-cream-100 px-3 py-1.5 flex justify-between text-xs">
            <span>2. Sarah</span><span>24%</span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "impostor",
    title: "Secret Grinch",
    posterTop: "HIDDEN ROLE",
    posterMain: "SECRET GRINCH",
    badge: "NEW",
    meta: ["Social Deduction", "Secret Phone Cards", "3–30+ Players", "Viral Party Hit"],
    desc: "Everyone receives the same secret Christmas word on their phone — except 1 hidden Secret Grinch. Give clever 1-word clues out loud and vote to unmask the impostor!",
    gradient: "linear-gradient(155deg, #217A42 0%, #0E4221 55%, #04170B 100%)",
    posterArt: (
      <div className="absolute inset-0 flex flex-col items-center justify-center pb-14 pointer-events-none">
        <div className="w-20 h-24 rounded-2xl bg-cran-600 border-2 border-gold-400 shadow-2xl flex flex-col items-center justify-center rotate-[-5deg]">
          <span className="text-4xl">👺</span>
          <span className="text-[8px] font-extrabold uppercase tracking-wider text-gold-300 mt-1">IMPOSTOR</span>
        </div>
      </div>
    ),
    wideArt: (
      <div className="absolute inset-0 flex items-center justify-end pr-6 sm:pr-10 pb-8 pointer-events-none">
        <div className="flex gap-3">
          <div className="w-32 rounded-2xl bg-pine-800/95 border-2 border-gold-400/60 p-3 text-center shadow-2xl">
            <div className="text-3xl">🎄</div>
            <p className="text-[8px] uppercase text-gold-300 font-bold mt-1">Secret Word</p>
            <p className="font-display text-sm text-white">Gingerbread</p>
          </div>
          <div className="w-32 rounded-2xl bg-cran-600/95 border-2 border-gold-400 p-3 text-center shadow-2xl">
            <div className="text-3xl">👺</div>
            <p className="text-[8px] uppercase text-gold-300 font-bold mt-1">Hidden Role</p>
            <p className="font-display text-sm text-white">THE GRINCH!</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "wheel",
    title: "Holiday Wheel",
    posterTop: "SPIN & SOLVE",
    posterMain: "WHEEL",
    badge: "NEW",
    meta: ["Spinning Wheel", "Letter Board", "Coal & Freeze", "Solve Buzzers"],
    desc: "Spin the Christmas prize wheel for up to 1,000 points (watch out for Coal & Freeze!), flip hidden letters across the holiday phrase board, and buzz in to solve!",
    gradient: "linear-gradient(155deg, #117B82 0%, #09454A 55%, #031B1D 100%)",
    posterArt: (
      <div className="absolute inset-0 flex flex-col items-center justify-center pb-14 pointer-events-none">
        <div className="text-6xl drop-shadow-2xl">🎡</div>
        <span className="mt-2 bg-gold-400 text-ink font-block text-[10px] px-2.5 py-0.5 rounded-full">1000 PTS</span>
      </div>
    ),
    wideArt: (
      <div className="absolute inset-0 flex items-center justify-end pr-6 sm:pr-10 pb-8 pointer-events-none">
        <div className="w-[270px] sm:w-[320px] rounded-2xl bg-[#042124]/90 border border-gold-400/45 p-4 text-center space-y-2.5 shadow-2xl backdrop-blur-md">
          <div className="flex justify-center gap-1 flex-wrap">
            {"JINGLE BELLS".split("").map((ch, i) => (
              <span
                key={i}
                className={`w-5 h-7 rounded grid place-items-center font-block text-xs ${
                  ch === " "
                    ? "w-2"
                    : ["J", "N", "G", "L", "E", "B", "S"].includes(ch)
                    ? "bg-cream-50 text-pine-900"
                    : "bg-pine-800 border border-white/25 text-transparent"
                }`}
              >
                {ch}
              </span>
            ))}
          </div>
          <span className="inline-block bg-gold-400 text-ink font-block text-xs px-4 py-1 rounded-full">
            🎡 Spun: 500 PTS
          </span>
        </div>
      </div>
    ),
  },
  {
    id: "price",
    title: "Christmas Price is Right",
    posterTop: "HOLIDAY",
    posterMain: "PRICE IS RIGHT",
    badge: "NEW",
    meta: ["Guess the Price", "Real Holiday Gifts", "Closest Wins", "Phone Keypad"],
    desc: "Festive gifts, decor & nostalgic toys appear on TV while players lock in their dollar guess on their phone. Closest without going over takes the round!",
    gradient: "linear-gradient(155deg, #C75B12 0%, #7A2E08 55%, #2B0F02 100%)",
    posterArt: (
      <div className="absolute inset-0 flex flex-col items-center justify-center pb-14 pointer-events-none">
        <div className="rounded-2xl bg-gold-400 text-ink px-4 py-2 font-block text-2xl shadow-xl rotate-[-6deg] border-2 border-white">
          $68
        </div>
        <span className="text-3xl mt-2">🚂</span>
      </div>
    ),
    wideArt: (
      <div className="absolute inset-0 flex items-center justify-end pr-6 sm:pr-10 pb-8 pointer-events-none">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-cream-50 text-pine-900 p-3.5 text-center shadow-2xl w-44">
            <div className="text-4xl">🚂</div>
            <div className="font-serif text-xs font-bold mt-1">Holiday Train Set</div>
            <div className="mt-1.5 inline-block bg-cran-600 text-white font-block text-xl px-3 py-0.5 rounded-lg">$68</div>
          </div>
          <div className="hidden sm:block rounded-2xl bg-black/50 border border-gold-400/50 p-3 text-center w-28">
            <span className="text-[9px] uppercase text-gold-300 font-bold">Your Guess</span>
            <div className="bg-white text-pine-900 font-block text-xl rounded-lg py-1.5 mt-1">$65</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "mc",
    title: "Christmas Trivia Quiz",
    posterTop: "SPEED",
    posterMain: "TRIVIA QUIZ",
    meta: ["4 Choices", "True or False", "Would You Rather", "Speed Bonus"],
    desc: "Fast-paced Christmas trivia with live countdown timers and speed bonuses. Includes Classic Trivia, True or False, Would You Rather & Holiday Polls.",
    gradient: "linear-gradient(155deg, #175C43 0%, #0B3325 55%, #04140E 100%)",
    posterArt: (
      <div className="absolute inset-0 flex items-center justify-center pb-14 pointer-events-none">
        <div className="grid grid-cols-2 gap-1.5 w-28">
          <div className="rounded-lg bg-cran-600 py-3 text-center font-block text-sm text-white">A</div>
          <div className="rounded-lg bg-gold-400 py-3 text-center font-block text-sm text-ink ring-2 ring-white">B ✓</div>
          <div className="rounded-lg bg-white/15 py-3 text-center font-block text-sm text-white">C</div>
          <div className="rounded-lg bg-white/15 py-3 text-center font-block text-sm text-white">D</div>
        </div>
      </div>
    ),
    wideArt: (
      <div className="absolute inset-0 flex items-center justify-end pr-6 sm:pr-10 pb-8 pointer-events-none">
        <div className="w-[270px] sm:w-[310px] rounded-2xl bg-[#072119]/90 border border-white/20 p-3.5 shadow-2xl space-y-2 backdrop-blur-md">
          <div className="rounded-xl bg-cream-50 text-pine-900 p-2.5 text-center font-serif text-xs">
            In &lsquo;Home Alone&rsquo;, where are the McCallisters flying?
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold text-white">
            <div className="rounded-lg bg-cran-600/40 py-1.5 px-2.5 opacity-60">🎄 London</div>
            <div className="rounded-lg bg-pine-600 py-1.5 px-2.5 ring-2 ring-gold-400">🎁 Paris ✓</div>
            <div className="rounded-lg bg-cran-500/40 py-1.5 px-2.5 opacity-60">⭐ Rome</div>
            <div className="rounded-lg bg-pine-700/40 py-1.5 px-2.5 opacity-60">🔔 New York</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "buzzer",
    title: "Emoji & Song Buzzer",
    posterTop: "FASTEST FINGER",
    posterMain: "SPEED BUZZER",
    meta: ["Emoji Movies", "Emoji Songs", "Finish the Lyric", "Holiday Riddles"],
    desc: "Giant emojis, carol lyrics, and riddles flash on the TV — phones turn into giant red BUZZERS! First player to slam their phone locks everyone else out.",
    gradient: "linear-gradient(155deg, #4B2C9E 0%, #271559 55%, #0E0724 100%)",
    posterArt: (
      <div className="absolute inset-0 flex flex-col items-center justify-center pb-14 pointer-events-none">
        <div className="w-20 h-20 rounded-full bg-cran-600 border-4 border-cran-500 shadow-[0_7px_0_#6e1220] grid place-items-center font-block text-lg text-white">
          BUZZ!
        </div>
      </div>
    ),
    wideArt: (
      <div className="absolute inset-0 flex items-center justify-end pr-6 sm:pr-10 pb-8 pointer-events-none">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-cream-50 text-pine-900 p-4 text-center shadow-2xl">
            <div className="text-2xl">🚂 🎫 ☕ 🔔 🎅</div>
            <p className="text-[9px] font-bold uppercase text-cran-600 mt-1">Emoji Movie</p>
            <span className="inline-block mt-1 bg-pine-800 text-gold-300 text-[10px] font-bold px-2.5 py-0.5 rounded">
              Polar Express
            </span>
          </div>
          <div className="hidden sm:grid w-20 h-20 rounded-full bg-cran-600 border-4 border-white/30 shadow-[0_6px_0_#6e1220] place-items-center font-block text-sm text-white">
            BUZZ!
          </div>
        </div>
      </div>
    ),
  },
];

const PACKS_ROW = [
  { title: "Emoji Movies", sub: "Speed Buzzer", emoji: "🍿", grad: "from-[#7F1D2C] to-[#26070D]", mode: "buzzer" },
  { title: "Finish the Lyric", sub: "Sing-Along Buzzer", emoji: "🎤", grad: "from-[#174F3B] to-[#071D15]", mode: "buzzer" },
  { title: "True or False", sub: "50/50 Rapid Fire", emoji: "🤔", grad: "from-[#1E3B78] to-[#0A1633]", mode: "mc" },
  { title: "Would You Rather", sub: "Holiday Icebreaker", emoji: "⚖️", grad: "from-[#6E2242] to-[#240815]", mode: "mc" },
  { title: "Santa's Riddles", sub: "North Pole Mystery", emoji: "🎁", grad: "from-[#12595C] to-[#062224]", mode: "buzzer" },
  { title: "World Traditions", sub: "Global Trivia", emoji: "🌍", grad: "from-[#8A3B12] to-[#2E1205]", mode: "mc" },
];

export function NetflixGameRow() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const cur = GAMES[activeIdx];

  useEffect(() => {
    if (paused) return;
    const iv = setInterval(() => {
      setActiveIdx((i) => (i + 1) % GAMES.length);
    }, 6000);
    return () => clearInterval(iv);
  }, [paused, activeIdx]);

  // Keep active card smoothly visible in the horizontal rail
  useEffect(() => {
    const el = cardRefs.current[activeIdx];
    const rail = railRef.current;
    if (!el || !rail) return;
    const targetLeft = el.offsetLeft - 16;
    rail.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeIdx]);

  const step = (dir: number) => setActiveIdx((i) => (i + dir + GAMES.length) % GAMES.length);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 pt-6 pb-16">
      {/* SECTION ROW HEADER */}
      <div className="flex items-center justify-between gap-4 mb-3.5">
        <div className="flex items-center gap-3">
          <h1 className="font-display text-lg sm:text-xl text-cream-50 tracking-tight">
            Christmas Party Games
          </h1>
          <span className="text-xs font-bold text-gold-300/90 bg-gold-400/10 border border-gold-400/25 px-2.5 py-0.5 rounded-full">
            9 Live TV &amp; Phone Games
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-cream-200/60 tabular-nums mr-1">
            {String(activeIdx + 1).padStart(2, "0")} / {String(GAMES.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label="Previous game"
            onClick={() => step(-1)}
            className="w-8 h-8 rounded-full bg-white/8 hover:bg-white/15 border border-white/15 text-white grid place-items-center transition"
          >
            <RiArrowLeftSLine className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Next game"
            onClick={() => step(1)}
            className="w-8 h-8 rounded-full bg-white/8 hover:bg-white/15 border border-white/15 text-white grid place-items-center transition"
          >
            <RiArrowRightSLine className="size-4" />
          </button>
        </div>
      </div>

      {/* NETFLIX-STYLE EXPANDING POSTER ROW */}
      <div
        ref={railRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="flex items-stretch gap-3.5 overflow-x-auto pb-2 pt-1 px-0.5 [scrollbar-width:none] snap-x"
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
              onClick={() => setActiveIdx(i)}
              style={{ background: g.gradient }}
              className={`relative shrink-0 snap-start rounded-2xl overflow-hidden text-left transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] h-[270px] sm:h-[310px] group ${
                active
                  ? "w-[330px] sm:w-[540px] lg:w-[590px] ring-2 ring-white shadow-[0_18px_50px_rgba(0,0,0,0.55)]"
                  : "w-[165px] sm:w-[195px] opacity-85 hover:opacity-100 hover:scale-[1.02] ring-1 ring-white/15"
              }`}
            >
              {/* Subtle vignette overlay so bottom title always pops cleanly */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10 z-10 pointer-events-none" />
              {active && (
                <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/20 to-transparent z-10 pointer-events-none" />
              )}

              {/* Top-left subtle brand monogram + badge */}
              <div className="relative z-20 p-3.5 flex items-center justify-between">
                <span className="font-display font-black text-xs tracking-widest text-gold-300 drop-shadow">
                  DM
                </span>
                {g.badge && (
                  <span className="text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-cran-600 text-white border border-white/25 shadow">
                    {g.badge}
                  </span>
                )}
              </div>

              {/* Card Artwork: switches between tall poster art & wide landscape preview */}
              <div className="z-0">{active ? g.wideArt : g.posterArt}</div>

              {/* Bottom Movie-Poster Title Lockup */}
              <div className="absolute bottom-0 left-0 right-0 z-20 p-4 sm:p-5">
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.22em] text-gold-300">
                  {g.posterTop}
                </span>
                <span
                  className={`block font-display font-black uppercase text-white leading-[0.95] tracking-tight drop-shadow-lg mt-0.5 ${
                    active ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"
                  }`}
                >
                  {g.posterMain}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* NETFLIX-STYLE DETAILS & SINGLE CTA DIRECTLY BELOW THE SELECTED CARD */}
      <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/10 pb-8">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-bold text-cream-100">
            {cur.meta.map((m, idx) => (
              <span key={m} className="inline-flex items-center gap-2.5">
                {idx > 0 && <span className="text-gold-400">•</span>}
                <span>{m}</span>
              </span>
            ))}
          </div>
          <p className="mt-2.5 text-sm sm:text-base text-cream-200/80 leading-relaxed">
            {cur.desc}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={BRAND.etsy}
            target="_blank"
            rel="noreferrer"
            style={{ backgroundColor: "#F1641E", color: "#FFFFFF" }}
            className="btn text-sm sm:text-base font-extrabold px-7 py-3 shadow-[0_10px_28px_rgba(241,100,30,0.35)] hover:brightness-110 border border-white/25"
          >
            <RiShoppingBag3Line className="size-5" /> Buy on Etsy
          </a>
          <Link
            href={`/demo?mode=${cur.id}`}
            className="btn bg-white text-pine-950 hover:bg-gold-300 text-sm sm:text-base font-extrabold px-6 py-3 shadow-md"
          >
            <RiPlayFill className="size-5" /> Try {cur.posterMain} Demo
          </Link>
        </div>
      </div>

      {/* SECOND NETFLIX ROW: READY-TO-PLAY HOLIDAY PACKS */}
      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
          <h2 className="font-display text-base sm:text-lg text-cream-50">
            More Included Holiday Packs (17 Total)
          </h2>
          <div className="flex flex-wrap items-center gap-4 text-xs text-cream-200/75">
            <Link href="/redeem" className="inline-flex items-center gap-1 hover:text-gold-300 transition font-semibold">
              <RiKey2Line className="size-3.5 text-gold-300" /> Activate Etsy Order →
            </Link>
            <Link href="/join" className="inline-flex items-center gap-1 hover:text-gold-300 transition font-semibold">
              <RiSmartphoneLine className="size-3.5 text-gold-300" /> Join with Room PIN →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {PACKS_ROW.map((p) => (
            <Link
              key={p.title}
              href={`/demo?mode=${p.mode}`}
              className={`group relative rounded-xl bg-gradient-to-br ${p.grad} border border-white/12 hover:border-gold-400/70 p-4 h-32 flex flex-col justify-between overflow-hidden transition hover:scale-[1.02] shadow-lg`}
            >
              <span className="text-3xl transition-transform group-hover:scale-110 origin-left">{p.emoji}</span>
              <div>
                <div className="font-serif text-sm font-bold text-white leading-tight">{p.title}</div>
                <div className="text-[11px] text-gold-300/90 font-semibold mt-0.5">{p.sub}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
