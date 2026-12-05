"use client";
import { useState } from "react";
import Link from "next/link";
import { RiPlayCircleLine, RiSmartphoneLine, RiTv2Line, RiSparkling2Fill } from "@remixicon/react";
import type { Format } from "@/lib/types";

interface ShowcaseItem {
  id: Format;
  emoji: string;
  name: string;
  tag: string;
  isNew?: boolean;
  headline: string;
  desc: string;
  phoneAction: string;
  tvPreview: React.ReactNode;
  phonePreview: React.ReactNode;
}

const GAMES: ShowcaseItem[] = [
  {
    id: "bingo",
    emoji: "🎱",
    name: "Live Bingo",
    tag: "Unique 5×5 Cards",
    isNew: true,
    headline: "Every phone gets its own holiday Bingo card",
    desc: "Draw Christmas tiles on the TV while players tap matching squares on their phone. First 5-in-a-row lights up the BINGO button with instant verification!",
    phoneAction: "Tap called holiday tiles & press BINGO",
    tvPreview: (
      <div className="space-y-3 text-center">
        <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-gold-300 bg-black/30 px-3 py-1 rounded-full">
          Latest Drawn Tile · 12 / 32
        </span>
        <div className="card p-5 max-w-xs mx-auto">
          <div className="text-5xl">🦌</div>
          <div className="font-display text-2xl text-pine-900 mt-1">Rudolph</div>
        </div>
        <div className="flex justify-center gap-1.5 flex-wrap text-xs">
          {["🎅 Santa", "🎄 Tree", "🍪 Cookie", "⛄ Snowman", "🔔 Bells"].map((t) => (
            <span key={t} className="bg-white/10 text-cream-100 px-2.5 py-1 rounded-lg font-semibold">{t}</span>
          ))}
        </div>
      </div>
    ),
    phonePreview: (
      <div className="space-y-2">
        <div className="grid grid-cols-5 gap-1">
          {["🎅","🎄","⛄","🍪","🎁","🧦","🦌","⭐","❄️","🔔","🕯️","🧣","⭐","☕","🧝","🐧","🔥","🎀","🧥","🚂","👼","🌿","🎻","✨","🍬"].map((em, i) => (
            <div
              key={i}
              className={`aspect-square rounded-lg grid place-items-center text-sm ${
                [0, 6, 12, 18, 24].includes(i)
                  ? "bg-cran-600 text-white ring-1 ring-gold-400 font-bold"
                  : "bg-cream-50 text-pine-900"
              }`}
            >
              {em}
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-gold-400 text-ink text-center py-1.5 text-xs font-extrabold">
          🎉 CALL BINGO!
        </div>
      </div>
    ),
  },
  {
    id: "board",
    emoji: "🎛️",
    name: "Jeopardy",
    tag: "5×5 Category Grid",
    headline: "Classic 5×5 holiday board with Final Wager",
    desc: "Pick categories from 100 to 500 points on the big screen. Players race to buzz in from their phones, plus a Final Jeopardy wager round!",
    phoneAction: "Race to hit the giant red BUZZ button",
    tvPreview: (
      <div className="grid grid-cols-4 gap-1.5 text-center">
        {["MOVIES", "SONGS", "SANTA", "FOOD"].map((c) => (
          <div key={c} className="bg-cran-600 text-white text-[10px] font-extrabold py-1.5 rounded-lg">{c}</div>
        ))}
        {[100, 100, 100, 100, 200, 200, 200, 200, 300, 300, 300, 300].map((v, i) => (
          <div key={i} className={`py-2 rounded-lg font-block text-sm border ${i === 5 ? "bg-cran-600 border-gold-400 text-white" : "bg-pine-800 border-white/25 text-gold-300"}`}>
            {v}
          </div>
        ))}
      </div>
    ),
    phonePreview: (
      <div className="py-5 text-center space-y-2">
        <div className="w-28 h-28 mx-auto rounded-full bg-cran-600 border-4 border-cran-500 shadow-[0_8px_0_#6e1220] grid place-items-center font-block text-2xl text-white">
          BUZZ!
        </div>
        <p className="text-[11px] text-cream-200/80">Fastest buzz locks out other teams</p>
      </div>
    ),
  },
  {
    id: "top",
    emoji: "👨‍👩‍👧‍👦",
    name: "Family Feud",
    tag: "Top Survey Answers",
    headline: "Flip survey tiles, avoid 3 strikes & bank points",
    desc: "Two holiday teams face off to guess the most popular Christmas survey answers. Includes dramatic red X strikes and point banking!",
    phoneAction: "Buzz in for the face-off round",
    tvPreview: (
      <div className="space-y-1.5">
        <p className="text-center font-serif text-sm text-gold-300 mb-2">Name something people do on Christmas morning</p>
        <div className="rounded-xl bg-cran-600 text-white px-3.5 py-2 flex justify-between text-xs font-bold border border-white/30">
          <span>1. Open Presents</span><span className="bg-white text-cran-700 px-2 rounded font-block">45</span>
        </div>
        <div className="rounded-xl bg-cran-600 text-white px-3.5 py-2 flex justify-between text-xs font-bold border border-white/30">
          <span>2. Big Breakfast</span><span className="bg-white text-cran-700 px-2 rounded font-block">24</span>
        </div>
        <div className="rounded-xl bg-pine-800 text-white/60 px-3.5 py-2 text-center text-xs font-block border border-white/20">3</div>
      </div>
    ),
    phonePreview: (
      <div className="py-5 text-center space-y-2">
        <div className="inline-flex gap-1.5 mb-2">
          <span className="w-7 h-7 rounded-lg bg-cran-600 text-white grid place-items-center font-block text-sm">✕</span>
          <span className="w-7 h-7 rounded-lg bg-black/30 text-white/25 grid place-items-center font-block text-sm">✕</span>
          <span className="w-7 h-7 rounded-lg bg-black/30 text-white/25 grid place-items-center font-block text-sm">✕</span>
        </div>
        <div className="w-24 h-24 mx-auto rounded-full bg-cran-600 border-4 border-white/30 grid place-items-center font-block text-xl text-white">
          BUZZ!
        </div>
      </div>
    ),
  },
  {
    id: "mostlikely",
    emoji: "🕵️",
    name: "Most Likely To",
    tag: "Live Room Vote",
    isNew: true,
    headline: "Vote for real players in the room on funny prompts",
    desc: "Prompts like 'Who is most likely to re-gift a present?' appear on TV while everyone picks a guest from the room on their phone!",
    phoneAction: "Vote for any player in the room",
    tvPreview: (
      <div className="space-y-2.5">
        <div className="card p-3.5 text-center font-serif text-sm text-pine-900">
          &ldquo;Who is most likely to peek at their presents early?&rdquo;
        </div>
        <div className="space-y-1.5 text-xs">
          <div className="bg-cran-600 text-white rounded-xl px-3 py-2 flex justify-between font-bold border border-gold-400">
            <span>👑 Uncle Mike</span><span>62%</span>
          </div>
          <div className="bg-white/10 text-cream-100 rounded-xl px-3 py-2 flex justify-between font-semibold">
            <span>2. Sarah</span><span>25%</span>
          </div>
        </div>
      </div>
    ),
    phonePreview: (
      <div className="grid grid-cols-2 gap-1.5 py-2">
        {["🎅 Mike", "🦌 Sarah", "⛄ Alex", "🍪 Chloe"].map((p, i) => (
          <div key={p} className={`rounded-xl py-3 px-2 text-center text-xs font-bold border ${i === 0 ? "bg-cran-600 border-gold-400 text-white" : "bg-white/10 border-white/20 text-cream-100"}`}>
            {p}
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "impostor",
    emoji: "🎭",
    name: "Secret Grinch",
    tag: "Hidden Role Game",
    isNew: true,
    headline: "Everyone knows the secret word — except 1 Grinch!",
    desc: "Players secretly peek their role on their phone, give 1-word clues out loud, and vote to catch the Secret Grinch before they blend in!",
    phoneAction: "Tap-to-peek secret role & vote out the Grinch",
    tvPreview: (
      <div className="card p-5 text-center space-y-2">
        <span className="inline-block bg-pine-800 text-white text-[10px] font-bold uppercase px-3 py-0.5 rounded-full">
          Category: Holiday Food
        </span>
        <div className="text-4xl">🤫🎄👺</div>
        <div className="font-display text-xl text-pine-900">Find the Secret Grinch!</div>
        <p className="text-xs text-ink/70">Give 1 clue each, then vote on phones</p>
      </div>
    ),
    phonePreview: (
      <div className="rounded-2xl bg-cran-600 border-2 border-gold-400 p-4 text-center space-y-1 my-2">
        <div className="text-3xl">👺</div>
        <p className="text-[10px] uppercase font-bold text-gold-300">Secret Role</p>
        <p className="font-display text-base text-white">YOU ARE THE GRINCH!</p>
        <p className="text-[10px] text-white/85">Blend in & pretend you know the word</p>
      </div>
    ),
  },
  {
    id: "wheel",
    emoji: "🎡",
    name: "Holiday Wheel",
    tag: "Spin & Solve",
    isNew: true,
    headline: "Spin the Christmas wheel & reveal hidden phrases",
    desc: "Spin for 100–1000 points (watch out for Coal & Freeze!), guess letters on the interactive TV board, and buzz in to solve!",
    phoneAction: "Buzz in when you can solve the phrase",
    tvPreview: (
      <div className="space-y-3 text-center">
        <span className="bg-cran-600 text-white text-[10px] font-bold uppercase px-3 py-0.5 rounded-full">Classic Song</span>
        <div className="flex justify-center gap-1 flex-wrap">
          {"JINGLE BELLS".split("").map((ch, i) => (
            <span key={i} className={`w-6 h-8 rounded grid place-items-center font-block text-sm ${ch === " " ? "w-3" : ["J","N","G","L","E","B","S"].includes(ch) ? "bg-cream-50 text-pine-900" : "bg-pine-800 border border-white/30 text-transparent"}`}>
              {ch}
            </span>
          ))}
        </div>
        <span className="inline-block bg-gold-400 text-ink font-block text-sm px-4 py-1 rounded-full">🎡 Spun: 500 PTS</span>
      </div>
    ),
    phonePreview: (
      <div className="py-5 text-center space-y-2">
        <div className="w-28 h-28 mx-auto rounded-full bg-cran-600 border-4 border-gold-400 grid place-items-center font-block text-xl text-white">
          SOLVE!
        </div>
        <p className="text-[11px] text-cream-200/80">Tap to buzz & solve the puzzle</p>
      </div>
    ),
  },
  {
    id: "price",
    emoji: "💰",
    name: "Price is Right",
    tag: "Guess the Price",
    isNew: true,
    headline: "Guess real holiday gift prices — closest wins!",
    desc: "Festive gifts & toys appear on TV while players type their dollar guess on their phone. Closest without going over takes the round!",
    phoneAction: "Type your dollar guess ($) & lock it in",
    tvPreview: (
      <div className="card p-4 text-center space-y-2">
        <div className="text-4xl">🚂</div>
        <div className="font-serif text-base text-pine-900">Electric Christmas Train Set</div>
        <span className="inline-block bg-cran-600 text-white font-block text-2xl px-4 py-1 rounded-xl border-2 border-gold-400">
          $68
        </span>
      </div>
    ),
    phonePreview: (
      <div className="space-y-2 py-3">
        <div className="rounded-xl bg-white text-pine-900 font-block text-2xl text-center py-2 border-2 border-gold-400">
          $ 65
        </div>
        <div className="rounded-xl bg-gold-400 text-ink text-center py-2 text-xs font-extrabold">
          💰 Lock In Price
        </div>
      </div>
    ),
  },
  {
    id: "mc",
    emoji: "🎯",
    name: "Trivia Quiz",
    tag: "Fast Multiple Choice",
    headline: "Speed-bonus Christmas trivia on every phone",
    desc: "Includes Classic Trivia, True or False, Would You Rather & Holiday Polls. Faster correct answers earn bigger speed bonuses!",
    phoneAction: "Tap A, B, C or D before time runs out",
    tvPreview: (
      <div className="space-y-2.5">
        <div className="card p-3.5 text-center font-serif text-sm text-pine-900">
          In &lsquo;Home Alone&rsquo;, where are the McCallisters flying for Christmas?
        </div>
        <div className="grid grid-cols-2 gap-1.5 text-xs font-bold">
          <div className="bg-cran-600/40 text-white/60 rounded-xl p-2">🎄 London</div>
          <div className="bg-pine-600 text-white ring-2 ring-gold-400 rounded-xl p-2">🎁 Paris ✓</div>
          <div className="bg-cran-500/40 text-white/60 rounded-xl p-2">⭐ Rome</div>
          <div className="bg-pine-700/40 text-white/60 rounded-xl p-2">🔔 New York</div>
        </div>
      </div>
    ),
    phonePreview: (
      <div className="grid grid-cols-2 gap-1.5 py-2 text-xs font-bold text-white">
        <div className="bg-cran-600 rounded-xl py-4 text-center">🎄 A</div>
        <div className="bg-pine-600 rounded-xl py-4 text-center ring-2 ring-white">🎁 B</div>
        <div className="bg-cran-500 rounded-xl py-4 text-center">⭐ C</div>
        <div className="bg-pine-700 rounded-xl py-4 text-center">🔔 D</div>
      </div>
    ),
  },
  {
    id: "buzzer",
    emoji: "🔔",
    name: "Speed Buzzer",
    tag: "Emoji & Lyrics",
    headline: "Emoji movies, songs, finish the lyric & riddles",
    desc: "Giant emojis or opening carol lyrics flash on TV — first guest to slam their phone buzzer shouts or sings the answer!",
    phoneAction: "Slam the phone buzzer first to answer",
    tvPreview: (
      <div className="card p-5 text-center space-y-2">
        <div className="text-4xl">🚂 🎫 ☕ 🔔 🎅</div>
        <span className="text-xs font-bold uppercase text-cran-600">Emoji Christmas Movie</span>
        <div className="text-xs font-bold bg-pine-800 text-gold-300 rounded-lg py-1 px-3 inline-block">
          Answer: The Polar Express
        </div>
      </div>
    ),
    phonePreview: (
      <div className="py-5 text-center">
        <div className="w-28 h-28 mx-auto rounded-full bg-cran-600 border-4 border-cran-500 shadow-[0_8px_0_#6e1220] grid place-items-center font-block text-2xl text-white">
          BUZZ!
        </div>
      </div>
    ),
  },
];

export function HomeShowcase() {
  const [activeId, setActiveId] = useState<Format>("bingo");
  const cur = GAMES.find((g) => g.id === activeId) || GAMES[0];

  return (
    <section id="games" className="mt-10">
      {/* Top Game Selector Tab Bar */}
      <div className="rounded-2xl bg-black/30 border border-white/12 p-1.5 backdrop-blur-md">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {GAMES.map((g) => {
            const active = g.id === activeId;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveId(g.id)}
                className={`relative shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-bold transition whitespace-nowrap ${
                  active
                    ? "bg-gradient-to-b from-cran-500 to-cran-600 text-white shadow-md ring-1 ring-gold-400/70"
                    : "text-cream-100/80 hover:text-white hover:bg-white/10"
                }`}
              >
                <span className="text-base">{g.emoji}</span>
                <span>{g.name}</span>
                {g.isNew && (
                  <span className="text-[9px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-gold-400 text-ink leading-none">
                    New
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Preview Stage for Selected Game */}
      <div className="mt-5 rounded-3xl bg-gradient-to-br from-white/10 via-white/[0.06] to-black/25 border border-white/15 p-6 md:p-8 shadow-2xl backdrop-blur-md">
        <div className="grid lg:grid-cols-[1fr_1.15fr] gap-8 items-center">
          {/* Left: Info */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-gold-400/15 border border-gold-400/35 px-3.5 py-1 text-xs font-bold text-gold-300">
              <RiSparkling2Fill className="size-3.5" />
              {cur.emoji} {cur.name} · {cur.tag}
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-cream-50 leading-tight">
              {cur.headline}
            </h2>
            <p className="text-cream-100/80 text-base leading-relaxed">
              {cur.desc}
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl bg-black/25 border border-white/10 px-4 py-2.5 text-sm text-cream-100">
              <RiSmartphoneLine className="size-4 text-gold-300 shrink-0" />
              <span><b>On phones:</b> {cur.phoneAction}</span>
            </div>
            <div className="pt-2">
              <Link
                href={`/demo?mode=${cur.id}`}
                className="btn btn-gold text-sm px-6 py-3 shadow-lg"
              >
                <RiPlayCircleLine className="size-5" /> Test {cur.name} in Live Demo
              </Link>
            </div>
          </div>

          {/* Right: TV + Phone Mockup */}
          <div className="grid sm:grid-cols-[1.35fr_0.85fr] gap-4 items-center">
            <div className="rounded-2xl bg-pine-950/90 border-2 border-white/20 p-4 shadow-xl">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-cream-200/70 mb-3 pb-2 border-b border-white/10">
                <span className="inline-flex items-center gap-1 text-gold-300">
                  <RiTv2Line className="size-3.5" /> TV Screen
                </span>
                <span>PIN: 1225</span>
              </div>
              {cur.tvPreview}
            </div>

            <div className="rounded-[1.75rem] bg-pine-950 border-4 border-white/25 p-3 shadow-xl max-w-[220px] mx-auto w-full">
              <div className="flex items-center justify-between text-[10px] font-bold text-cream-200/70 mb-2 pb-1.5 border-b border-white/10">
                <span>📱 Player</span>
                <span className="text-gold-300">450 pts</span>
              </div>
              {cur.phonePreview}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
