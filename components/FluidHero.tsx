"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { RiArrowLeftSLine, RiArrowRightSLine, RiShoppingBag3Line, RiTv2Line } from "@remixicon/react";
import { BRAND } from "@/lib/brand";
import type { Format } from "@/lib/types";

interface HeroSlide {
  id: Format;
  name: string;
  giantWord: string;
  title: string;
  desc: string;
  bg: string;
  accent: string;
  floaters: { emoji: string; pos: string; blur: string; size: string; depth: number }[];
  visual: React.ReactNode;
}

const SLIDES: HeroSlide[] = [
  {
    id: "bingo",
    name: "Live Bingo",
    giantWord: "BINGO",
    title: "Live Christmas Bingo",
    desc: "Every guest gets a unique 5×5 holiday card on their phone. Draw on TV, tap to stamp, call BINGO!",
    bg: "radial-gradient(ellipse 80% 70% at 50% 45%, #A61C31 0%, #520A16 78%)",
    accent: "#F0C96E",
    floaters: [
      { emoji: "🎱", pos: "top-[18%] left-[7%]", blur: "blur-[1px]", size: "text-4xl", depth: 18 },
      { emoji: "🎄", pos: "bottom-[22%] left-[9%]", blur: "blur-[3px]", size: "text-6xl", depth: 36 },
      { emoji: "⭐", pos: "top-[22%] right-[8%]", blur: "blur-[1px]", size: "text-4xl", depth: 20 },
      { emoji: "🎁", pos: "bottom-[20%] right-[7%]", blur: "blur-[3.5px]", size: "text-6xl", depth: 40 },
    ],
    visual: (
      <div className="grid grid-cols-[1.2fr_0.85fr] gap-3 items-center w-full">
        <div className="rounded-2xl bg-[#0A1F18]/95 border border-white/20 p-4 shadow-2xl text-center">
          <div className="flex justify-between text-[10px] font-bold text-gold-300/80 mb-2">
            <span className="inline-flex items-center gap-1"><RiTv2Line className="size-3" /> TV STAGE</span>
            <span>12 / 32 DRAWN</span>
          </div>
          <div className="rounded-xl bg-cream-50 text-pine-900 py-4 px-3">
            <div className="text-4xl">🦌</div>
            <div className="font-display text-xl mt-1">Rudolph</div>
          </div>
          <div className="flex justify-center gap-1 mt-2.5 text-[10px]">
            {["🎅", "🎄", "🍪", "⛄", "🔔"].map((e) => (
              <span key={e} className="bg-white/10 px-2 py-0.5 rounded-md">{e}</span>
            ))}
          </div>
        </div>
        <div className="rounded-[1.6rem] bg-[#091C16] border-[3px] border-white/30 p-2.5 shadow-2xl">
          <div className="grid grid-cols-5 gap-1">
            {["🎅","🎄","⛄","🍪","🎁","🧦","🦌","⭐","❄️","🔔","🕯️","🧣","⭐","☕","🧝","🐧","🔥","🎀","🧥","🚂","👼","🌿","🎻","✨","🍬"].map((em, i) => (
              <div
                key={i}
                className={`aspect-square rounded grid place-items-center text-[11px] ${
                  [0, 6, 12, 18, 24].includes(i)
                    ? "bg-cran-600 text-white ring-1 ring-gold-400"
                    : "bg-cream-50 text-pine-900"
                }`}
              >
                {em}
              </div>
            ))}
          </div>
          <div className="mt-2 rounded-lg bg-gold-400 text-ink text-center py-1 text-[10px] font-extrabold">
            🎉 CALL BINGO!
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "board",
    name: "Jeopardy",
    giantWord: "JEOPARDY",
    title: "Christmas Jeopardy",
    desc: "Classic 5×5 holiday category board from 100 to 500 points, live phone buzzers & Final Wager.",
    bg: "radial-gradient(ellipse 80% 70% at 50% 45%, #1D3B8B 0%, #0A1538 78%)",
    accent: "#F0C96E",
    floaters: [
      { emoji: "🎛️", pos: "top-[19%] left-[7%]", blur: "blur-[1px]", size: "text-4xl", depth: 18 },
      { emoji: "❄️", pos: "bottom-[22%] left-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 36 },
      { emoji: "🏆", pos: "top-[21%] right-[8%]", blur: "blur-[1px]", size: "text-4xl", depth: 20 },
      { emoji: "✨", pos: "bottom-[21%] right-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 40 },
    ],
    visual: (
      <div className="grid grid-cols-[1.25fr_0.75fr] gap-3 items-center w-full">
        <div className="rounded-2xl bg-[#0B173D]/95 border border-gold-400/40 p-3.5 shadow-2xl">
          <div className="grid grid-cols-4 gap-1.5 text-center">
            {["MOVIES", "SONGS", "SANTA", "FOOD"].map((c) => (
              <div key={c} className="bg-cran-600 text-white text-[9px] font-extrabold py-1.5 rounded-md">{c}</div>
            ))}
            {[100,100,100,100,200,200,200,200,300,300,300,300].map((v, i) => (
              <div key={i} className={`py-2 rounded-md font-block text-xs border ${i === 5 ? "bg-gold-400 text-ink border-white" : "bg-[#152B6B] border-white/20 text-gold-300"}`}>
                {v}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[1.6rem] bg-[#091433] border-[3px] border-white/30 p-4 shadow-2xl text-center">
          <div className="w-24 h-24 mx-auto rounded-full bg-cran-600 border-4 border-cran-500 shadow-[0_7px_0_#6e1220] grid place-items-center font-block text-xl text-white">
            BUZZ!
          </div>
          <p className="text-[10px] text-cream-200/80 mt-2.5 font-semibold">Fastest buzz answers</p>
        </div>
      </div>
    ),
  },
  {
    id: "top",
    name: "Family Feud",
    giantWord: "FEUD",
    title: "Christmas Family Feud",
    desc: "Two holiday teams face off to flip the top survey answers, dodge 3 red strikes & bank the points.",
    bg: "radial-gradient(ellipse 80% 70% at 50% 45%, #12543E 0%, #062118 78%)",
    accent: "#F0C96E",
    floaters: [
      { emoji: "🔔", pos: "top-[18%] left-[7%]", blur: "blur-[1px]", size: "text-4xl", depth: 18 },
      { emoji: "🎄", pos: "bottom-[21%] left-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 36 },
      { emoji: "🎅", pos: "top-[20%] right-[8%]", blur: "blur-[1px]", size: "text-4xl", depth: 20 },
      { emoji: "🧦", pos: "bottom-[20%] right-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 40 },
    ],
    visual: (
      <div className="rounded-2xl bg-[#07241B]/95 border border-gold-400/40 p-4 shadow-2xl w-full max-w-md mx-auto space-y-2">
        <div className="flex justify-between text-[10px] font-bold text-gold-300">
          <span>CHRISTMAS MORNING SURVEY</span>
          <span>BANK: 69 PTS</span>
        </div>
        <div className="rounded-xl bg-cran-600 text-white px-3.5 py-2 flex justify-between text-xs font-bold border border-white/30">
          <span>1. Open Presents</span><span className="bg-white text-cran-700 px-2 rounded font-block">45</span>
        </div>
        <div className="rounded-xl bg-cran-600 text-white px-3.5 py-2 flex justify-between text-xs font-bold border border-white/30">
          <span>2. Big Holiday Breakfast</span><span className="bg-white text-cran-700 px-2 rounded font-block">24</span>
        </div>
        <div className="rounded-xl bg-pine-800/90 text-white/60 px-3.5 py-2 text-center text-xs font-block border border-white/20">3</div>
        <div className="flex justify-center gap-2 pt-1">
          <span className="w-7 h-7 rounded-lg bg-cran-600 text-white grid place-items-center font-block text-xs">✕</span>
          <span className="w-7 h-7 rounded-lg bg-black/30 text-white/25 grid place-items-center font-block text-xs">✕</span>
          <span className="w-7 h-7 rounded-lg bg-black/30 text-white/25 grid place-items-center font-block text-xs">✕</span>
        </div>
      </div>
    ),
  },
  {
    id: "mostlikely",
    name: "Most Likely To",
    giantWord: "VOTES",
    title: "Who's Most Likely To?",
    desc: "Hilarious holiday prompts appear on TV while everyone votes for real players in the room on their phone!",
    bg: "radial-gradient(ellipse 80% 70% at 50% 45%, #7C1E3C 0%, #310917 78%)",
    accent: "#F0C96E",
    floaters: [
      { emoji: "🕵️", pos: "top-[19%] left-[7%]", blur: "blur-[1px]", size: "text-4xl", depth: 18 },
      { emoji: "🥂", pos: "bottom-[22%] left-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 36 },
      { emoji: "👑", pos: "top-[20%] right-[8%]", blur: "blur-[1px]", size: "text-4xl", depth: 20 },
      { emoji: "🎁", pos: "bottom-[20%] right-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 40 },
    ],
    visual: (
      <div className="grid grid-cols-[1.2fr_0.8fr] gap-3 items-center w-full">
        <div className="rounded-2xl bg-[#270913]/95 border border-white/20 p-4 shadow-2xl space-y-2">
          <div className="rounded-xl bg-cream-50 text-pine-900 p-3 text-center font-serif text-xs leading-snug">
            &ldquo;Who is most likely to peek at their presents early?&rdquo;
          </div>
          <div className="rounded-xl bg-cran-600 text-white px-3 py-1.5 flex justify-between text-xs font-bold border border-gold-400">
            <span>👑 Uncle Mike</span><span>64%</span>
          </div>
          <div className="rounded-xl bg-white/10 text-cream-100 px-3 py-1.5 flex justify-between text-xs">
            <span>2. Sarah</span><span>24%</span>
          </div>
        </div>
        <div className="rounded-[1.6rem] bg-[#1E070F] border-[3px] border-white/30 p-3 shadow-2xl">
          <p className="text-[9px] uppercase font-bold text-gold-300 text-center mb-2">Tap a Player</p>
          <div className="grid grid-cols-2 gap-1.5 text-[10px] font-bold">
            <div className="rounded-lg bg-cran-600 border border-gold-400 text-white py-2.5 text-center">🎅 Mike</div>
            <div className="rounded-lg bg-white/10 text-white py-2.5 text-center">🦌 Sarah</div>
            <div className="rounded-lg bg-white/10 text-white py-2.5 text-center">⛄ Alex</div>
            <div className="rounded-lg bg-white/10 text-white py-2.5 text-center">🍪 Chloe</div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "impostor",
    name: "Secret Grinch",
    giantWord: "GRINCH",
    title: "Secret Grinch (Impostor)",
    desc: "Everyone gets the same secret Christmas word on their phone except 1 hidden Grinch. Give clues & catch them!",
    bg: "radial-gradient(ellipse 80% 70% at 50% 45%, #1B6235 0%, #082613 78%)",
    accent: "#F0C96E",
    floaters: [
      { emoji: "👺", pos: "top-[19%] left-[7%]", blur: "blur-[1px]", size: "text-4xl", depth: 18 },
      { emoji: "🤫", pos: "bottom-[22%] left-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 36 },
      { emoji: "🎄", pos: "top-[20%] right-[8%]", blur: "blur-[1px]", size: "text-4xl", depth: 20 },
      { emoji: "🎭", pos: "bottom-[20%] right-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 40 },
    ],
    visual: (
      <div className="grid grid-cols-2 gap-3 items-center w-full max-w-md mx-auto">
        <div className="rounded-[1.6rem] bg-pine-800 border-[3px] border-gold-400/70 p-4 shadow-2xl text-center">
          <div className="text-3xl">🎄</div>
          <p className="text-[9px] uppercase font-bold text-gold-300 mt-1">Secret Word</p>
          <p className="font-display text-lg text-white mt-0.5">Gingerbread</p>
          <p className="text-[10px] text-white/75 mt-1">Give 1 clever clue</p>
        </div>
        <div className="rounded-[1.6rem] bg-cran-600 border-[3px] border-gold-400 p-4 shadow-2xl text-center">
          <div className="text-3xl">👺</div>
          <p className="text-[9px] uppercase font-bold text-gold-300 mt-1">Hidden Role</p>
          <p className="font-display text-lg text-white mt-0.5">THE GRINCH!</p>
          <p className="text-[10px] text-white/85 mt-1">Blend in &amp; survive!</p>
        </div>
      </div>
    ),
  },
  {
    id: "wheel",
    name: "Holiday Wheel",
    giantWord: "WHEEL",
    title: "Holiday Wheel Show",
    desc: "Spin for up to 1,000 points (dodge Coal & Freeze!), flip hidden letters on TV & buzz in to solve!",
    bg: "radial-gradient(ellipse 80% 70% at 50% 45%, #0F6066 0%, #052629 78%)",
    accent: "#F0C96E",
    floaters: [
      { emoji: "🎡", pos: "top-[18%] left-[7%]", blur: "blur-[1px]", size: "text-4xl", depth: 18 },
      { emoji: "⭐", pos: "bottom-[22%] left-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 36 },
      { emoji: "🪨", pos: "top-[20%] right-[8%]", blur: "blur-[1px]", size: "text-4xl", depth: 20 },
      { emoji: "❄️", pos: "bottom-[20%] right-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 40 },
    ],
    visual: (
      <div className="rounded-2xl bg-[#052427]/95 border-2 border-gold-400/50 p-5 shadow-2xl w-full max-w-md mx-auto text-center space-y-3">
        <span className="bg-cran-600 text-white text-[10px] font-bold uppercase px-3 py-0.5 rounded-full">
          Classic Song
        </span>
        <div className="flex justify-center gap-1 flex-wrap">
          {"JINGLE BELLS".split("").map((ch, i) => (
            <span
              key={i}
              className={`w-7 h-9 rounded-md grid place-items-center font-block text-base ${
                ch === " "
                  ? "w-3"
                  : ["J", "N", "G", "L", "E", "B", "S"].includes(ch)
                  ? "bg-cream-50 text-pine-900 shadow"
                  : "bg-pine-800 border border-white/30 text-transparent"
              }`}
            >
              {ch}
            </span>
          ))}
        </div>
        <div className="inline-flex items-center gap-2 bg-gold-400 text-ink font-block text-sm px-5 py-1.5 rounded-full shadow">
          🎡 Spun: 500 PTS
        </div>
      </div>
    ),
  },
  {
    id: "price",
    name: "Price is Right",
    giantWord: "PRICE",
    title: "Christmas Price is Right",
    desc: "Festive gifts & toys appear on TV — type your dollar guess on your phone. Closest without going over wins!",
    bg: "radial-gradient(ellipse 80% 70% at 50% 45%, #A12A2A 0%, #481010 78%)",
    accent: "#F0C96E",
    floaters: [
      { emoji: "💰", pos: "top-[18%] left-[7%]", blur: "blur-[1px]", size: "text-4xl", depth: 18 },
      { emoji: "🚂", pos: "bottom-[22%] left-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 36 },
      { emoji: "🏷️", pos: "top-[20%] right-[8%]", blur: "blur-[1px]", size: "text-4xl", depth: 20 },
      { emoji: "🎁", pos: "bottom-[20%] right-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 40 },
    ],
    visual: (
      <div className="grid grid-cols-[1.2fr_0.8fr] gap-3 items-center w-full">
        <div className="rounded-2xl bg-cream-50 text-pine-900 p-4 shadow-2xl text-center">
          <div className="text-4xl">🚂</div>
          <div className="font-serif text-sm font-bold mt-1">Electric Christmas Train Set</div>
          <div className="mt-2 inline-block bg-cran-600 text-white font-block text-2xl px-4 py-1 rounded-xl border-2 border-gold-400">
            $68
          </div>
        </div>
        <div className="rounded-[1.6rem] bg-[#2D0A0A] border-[3px] border-white/30 p-3.5 shadow-2xl space-y-2 text-center">
          <span className="text-[9px] uppercase font-bold text-gold-300">Your Guess</span>
          <div className="rounded-xl bg-white text-pine-900 font-block text-2xl py-2 border-2 border-gold-400">$65</div>
          <div className="rounded-lg bg-gold-400 text-ink py-1.5 text-[10px] font-extrabold">💰 Lock In Price</div>
        </div>
      </div>
    ),
  },
  {
    id: "mc",
    name: "Trivia Quiz",
    giantWord: "TRIVIA",
    title: "Speed Christmas Trivia",
    desc: "Classic Trivia, True or False, Would You Rather & Holiday Polls with live speed bonuses on every phone.",
    bg: "radial-gradient(ellipse 80% 70% at 50% 45%, #114B39 0%, #051E17 78%)",
    accent: "#F0C96E",
    floaters: [
      { emoji: "🎯", pos: "top-[18%] left-[7%]", blur: "blur-[1px]", size: "text-4xl", depth: 18 },
      { emoji: "⛄", pos: "bottom-[22%] left-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 36 },
      { emoji: "🎄", pos: "top-[20%] right-[8%]", blur: "blur-[1px]", size: "text-4xl", depth: 20 },
      { emoji: "🍪", pos: "bottom-[20%] right-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 40 },
    ],
    visual: (
      <div className="rounded-2xl bg-[#07241B]/95 border border-white/20 p-4 shadow-2xl w-full max-w-md mx-auto space-y-2.5">
        <div className="rounded-xl bg-cream-50 text-pine-900 p-3 text-center font-serif text-sm">
          In &lsquo;Home Alone&rsquo;, where are the McCallisters flying for Christmas?
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs font-bold text-white">
          <div className="rounded-xl bg-cran-600/45 py-2 px-3 opacity-60">🎄 London</div>
          <div className="rounded-xl bg-pine-600 py-2 px-3 ring-2 ring-gold-400">🎁 Paris ✓</div>
          <div className="rounded-xl bg-cran-500/45 py-2 px-3 opacity-60">⭐ Rome</div>
          <div className="rounded-xl bg-pine-700/45 py-2 px-3 opacity-60">🔔 New York</div>
        </div>
      </div>
    ),
  },
  {
    id: "buzzer",
    name: "Speed Buzzer",
    giantWord: "BUZZER",
    title: "Emoji & Song Speed Buzzer",
    desc: "Emoji Movies, Emoji Songs, Finish the Lyric & North Pole Riddles — fastest phone buzz takes the floor!",
    bg: "radial-gradient(ellipse 80% 70% at 50% 45%, #27347A 0%, #0D1230 78%)",
    accent: "#F0C96E",
    floaters: [
      { emoji: "🍿", pos: "top-[18%] left-[7%]", blur: "blur-[1px]", size: "text-4xl", depth: 18 },
      { emoji: "🎶", pos: "bottom-[22%] left-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 36 },
      { emoji: "🎤", pos: "top-[20%] right-[8%]", blur: "blur-[1px]", size: "text-4xl", depth: 20 },
      { emoji: "🔔", pos: "bottom-[20%] right-[8%]", blur: "blur-[3px]", size: "text-6xl", depth: 40 },
    ],
    visual: (
      <div className="grid grid-cols-[1.2fr_0.8fr] gap-3 items-center w-full">
        <div className="rounded-2xl bg-cream-50 text-pine-900 p-5 shadow-2xl text-center">
          <div className="text-3xl sm:text-4xl">🚂 🎫 ☕ 🔔 🎅</div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-cran-600 mt-2">Emoji Christmas Movie</p>
          <span className="inline-block mt-2 bg-pine-800 text-gold-300 text-xs font-bold px-3 py-1 rounded-lg">
            The Polar Express
          </span>
        </div>
        <div className="rounded-[1.6rem] bg-[#10173D] border-[3px] border-white/30 p-4 shadow-2xl text-center">
          <div className="w-24 h-24 mx-auto rounded-full bg-cran-600 border-4 border-cran-500 shadow-[0_7px_0_#6e1220] grid place-items-center font-block text-xl text-white">
            BUZZ!
          </div>
        </div>
      </div>
    ),
  },
];

const DURATION_MS = 5500;

export function FluidHero() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLElement>(null);

  const cur = SLIDES[idx];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % SLIDES.length);
    }, DURATION_MS);
    return () => clearInterval(t);
  }, [paused, idx]);

  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMouse({ x, y });
  }

  const go = (next: number) => setIdx((next + SLIDES.length) % SLIDES.length);

  return (
    <section
      ref={stageRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setMouse({ x: 0, y: 0 });
      }}
      onMouseMove={onMouseMove}
      style={{ background: cur.bg }}
      className="relative w-full min-h-[540px] md:h-[580px] overflow-hidden transition-all duration-700 flex flex-col justify-between border-b border-white/10"
    >
      {/* Subtle festive snowfall shimmer */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(1.5px 1.5px at 14% 22%, #fff 50%, transparent 51%), radial-gradient(1px 1px at 72% 18%, #fff 50%, transparent 51%), radial-gradient(2px 2px at 84% 72%, rgba(255,255,255,.8) 50%, transparent 51%), radial-gradient(1.5px 1.5px at 26% 78%, #fff 50%, transparent 51%)",
          backgroundSize: "380px 380px",
        }}
      />

      {/* TOP CENTERED CLEAN TEXT NAV OF ALL 9 GAMES (NO BOXES, NO SCROLLBAR CLUTTER) */}
      <nav
        aria-label="Christmas Games"
        className="relative z-20 max-w-6xl mx-auto w-full px-4 pt-5 pb-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
      >
        {SLIDES.map((s, i) => {
          const active = i === idx;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setIdx(i)}
              aria-current={active ? "true" : undefined}
              className={`text-xs sm:text-[13px] font-semibold tracking-wide transition-all pb-1 border-b-2 ${
                active
                  ? "text-white border-gold-300 opacity-100"
                  : "text-white/70 border-transparent hover:text-white hover:opacity-100"
              }`}
            >
              {s.name}
            </button>
          );
        })}
      </nav>

      {/* FLOATING DEPTH-OF-FIELD HOLIDAY SPRITES */}
      {cur.floaters.map((f, i) => (
        <span
          key={`${cur.id}-${i}`}
          aria-hidden="true"
          style={{
            transform: `translate3d(${mouse.x * f.depth}px, ${mouse.y * f.depth * 0.7}px, 0)`,
          }}
          className={`pointer-events-none hidden md:block absolute ${f.pos} ${f.blur} ${f.size} opacity-80 select-none transition-transform duration-300 ease-out`}
        >
          {f.emoji}
        </span>
      ))}

      {/* CENTER LAYERED STAGE: GIANT WORDMARK + FLOATING INTERACTIVE CENTERPIECE */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-4">
        {/* Giant Typography Behind */}
        <div
          key={`word-${cur.id}`}
          aria-hidden="true"
          style={{
            transform: `translate3d(${mouse.x * -18}px, ${mouse.y * -10}px, 0)`,
          }}
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden transition-transform duration-300 ease-out"
        >
          <span className="font-display font-black uppercase text-white/[0.14] tracking-[-0.05em] leading-none text-[clamp(4.8rem,16vw,13.5rem)] whitespace-nowrap pop">
            {cur.giantWord}
          </span>
        </div>

        {/* Floating Live Game Visual */}
        <div
          key={`vis-${cur.id}`}
          style={{
            transform: `translate3d(${mouse.x * 16}px, ${mouse.y * 10}px, 0)`,
          }}
          className="relative z-10 w-full max-w-[520px] pop transition-transform duration-300 ease-out"
        >
          {cur.visual}
        </div>
      </div>

      {/* BOTTOM EDITORIAL BAR: TITLE/DESC LEFT • SINGLE BUY ON ETSY + DEMO CENTER • ARROWS RIGHT */}
      <div className="relative z-20 max-w-6xl mx-auto w-full px-5 pb-6 pt-2 grid md:grid-cols-[1fr_auto_1fr] items-end gap-4">
        <div className="text-center md:text-left">
          <h1 className="font-serif text-lg sm:text-xl text-white font-bold leading-tight">
            {cur.title}
          </h1>
          <p className="text-xs sm:text-[13px] text-white/75 mt-1 max-w-[38ch] mx-auto md:mx-0 leading-relaxed">
            {cur.desc}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={BRAND.etsy}
            target="_blank"
            rel="noreferrer"
            style={{ backgroundColor: "#F1641E", color: "#FFFFFF" }}
            className="btn text-sm font-extrabold px-6 py-2.5 shadow-[0_8px_24px_rgba(241,100,30,0.4)] hover:brightness-110 border border-white/25"
          >
            <RiShoppingBag3Line className="size-4" /> Buy on Etsy
          </a>
          <Link
            href={`/demo?mode=${cur.id}`}
            className="text-xs font-extrabold uppercase tracking-[0.16em] text-white border-b-2 border-gold-300 pb-1 hover:text-gold-300 transition"
          >
            Try Live Demo →
          </Link>
        </div>

        <div className="flex items-center justify-center md:justify-end gap-3">
          <button
            type="button"
            aria-label="Previous game"
            onClick={() => go(idx - 1)}
            className="w-10 h-10 rounded-full border border-white/30 bg-white/5 hover:bg-white/15 text-white grid place-items-center transition"
          >
            <RiArrowLeftSLine className="size-5" />
          </button>
          <span className="text-xs font-bold tracking-widest text-white/85 tabular-nums min-w-[48px] text-center">
            {String(idx + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label="Next game"
            onClick={() => go(idx + 1)}
            className="w-10 h-10 rounded-full border border-white/30 bg-white/5 hover:bg-white/15 text-white grid place-items-center transition"
          >
            <RiArrowRightSLine className="size-5" />
          </button>
        </div>
      </div>

      {/* 3PX AUTO-ADVANCE PROGRESS BAR */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/15">
        <div
          key={`${idx}-${paused}`}
          style={{
            animation: paused ? "none" : `heroProgress ${DURATION_MS}ms linear forwards`,
            width: paused ? "100%" : "0%",
          }}
          className="h-full bg-gold-300"
        />
      </div>

      <style jsx>{`
        @keyframes heroProgress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
