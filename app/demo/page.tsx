"use client";
import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  RiSmartphoneLine,
  RiTv2Line,
  RiCheckLine,
  RiTrophyLine,
  RiRefreshLine,
  RiKey2Line,
  RiShoppingBag3Line,
  RiMagicLine,
} from "@remixicon/react";
import { Header, Stage, OPTION_STYLE } from "@/components/ui";
import { AVATARS, AvatarBadge, getAvatar } from "@/lib/avatars";
import { BRAND } from "@/lib/brand";
import { sfx } from "@/lib/sound";
import { GEN_TOPICS, generateMcQuestions } from "@/lib/generator";
import { BINGO_BANK } from "@/lib/new-games-data";

type DemoMode =
  | "bingo"
  | "board"
  | "top"
  | "mostlikely"
  | "impostor"
  | "wheel"
  | "price"
  | "mc"
  | "buzzer"
  | "generator";

const DEMO_TABS: { id: DemoMode; emoji: string; label: string; isNew?: boolean }[] = [
  { id: "bingo", emoji: "🎱", label: "Live Bingo", isNew: true },
  { id: "board", emoji: "🎛️", label: "Jeopardy" },
  { id: "top", emoji: "👨‍👩‍👧‍👦", label: "Family Feud" },
  { id: "mostlikely", emoji: "🕵️", label: "Most Likely To", isNew: true },
  { id: "impostor", emoji: "🎭", label: "Secret Grinch", isNew: true },
  { id: "wheel", emoji: "🎡", label: "Holiday Wheel", isNew: true },
  { id: "price", emoji: "💰", label: "Price is Right", isNew: true },
  { id: "mc", emoji: "🎯", label: "Trivia Quiz" },
  { id: "buzzer", emoji: "🔔", label: "Speed Buzzer" },
  { id: "generator", emoji: "✨", label: "Generator" },
];

const DEMO_MC = [
  {
    q: "In 'Home Alone', where are the McCallisters flying to for Christmas?",
    options: ["London", "Paris", "Rome", "New York"],
    correct: 1,
    note: "Kevin gets left behind while the family flies to Paris!",
  },
  {
    q: "How many reindeer are named in ''Twas the Night Before Christmas'?",
    options: ["Six", "Seven", "Eight", "Ten"],
    correct: 2,
    note: "Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, and Blitzen!",
  },
];

const DEMO_FEUD = {
  q: "Name something people do on Christmas morning",
  answers: [
    { text: "Open presents / stockings", points: 45 },
    { text: "Eat a big breakfast", points: 24 },
    { text: "Stay in matching pajamas", points: 15 },
    { text: "Call family", points: 10 },
    { text: "Drink hot cocoa", points: 6 },
  ],
};

const DEMO_BOARD = [
  { cat: "MOVIES", pts: 100, q: "In 'Elf', what city does Buddy travel to?", a: "New York City" },
  { cat: "SONGS", pts: 100, q: "Complete: 'All I want for Christmas is...'", a: "You! (Mariah Carey)" },
  { cat: "NORTH POLE", pts: 200, q: "What snack do kids leave out for Santa?", a: "Milk & Cookies" },
  { cat: "FOOD", pts: 200, q: "What creamy holiday drink is topped with nutmeg?", a: "Eggnog" },
];

const DEMO_BUZZ = [
  { q: "🏠 😱 👦🏼 🎄 🦹‍♂️", hint: "Emoji Christmas Movie", a: "Home Alone" },
  { q: "🚂 🎫 ☕ 🔔 🎅", hint: "Emoji Christmas Movie", a: "The Polar Express" },
  { q: "🔔 🐎 🛷 ❄️ 🎶", hint: "Emoji Holiday Song", a: "Jingle Bells" },
];

const DEMO_BINGO_CARD = BINGO_BANK.slice(0, 24);
const DEMO_WHEEL_PHRASE = "JINGLE ALL THE WAY";

function DemoContent() {
  const sp = useSearchParams();
  const initialMode = (sp.get("mode") as DemoMode) || "bingo";
  const [mode, setMode] = useState<DemoMode>(DEMO_TABS.some((t) => t.id === initialMode) ? initialMode : "bingo");

  const [myAvatar, setMyAvatar] = useState<string>("santa");
  const [myName] = useState<string>("Jingle Jess");
  const [myScore, setMyScore] = useState<number>(450);

  // MC
  const [mcIdx, setMcIdx] = useState(0);
  const [mcPick, setMcPick] = useState<number | null>(null);
  const [mcRevealed, setMcRevealed] = useState(false);

  // Feud
  const [feudRevealed, setFeudRevealed] = useState<number[]>([0]);
  const [feudStrikes, setFeudStrikes] = useState(0);

  // Board
  const [boardActive, setBoardActive] = useState<number | null>(null);
  const [boardUsed, setBoardUsed] = useState<number[]>([]);
  const [boardShowAns, setBoardShowAns] = useState(false);
  const [boardBuzzed, setBoardBuzzed] = useState(false);

  // Buzzer
  const [buzzIdx, setBuzzIdx] = useState(0);
  const [buzzedIn, setBuzzedIn] = useState(false);
  const [buzzShowAns, setBuzzShowAns] = useState(false);

  // Bingo
  const [bingoDrawn, setBingoDrawn] = useState<number[]>([0, 2, 3, 6]);
  const [bingoMarked, setBingoMarked] = useState<number[]>([0, 2, 12]);
  const [bingoWon, setBingoWon] = useState(false);

  // Most Likely
  const [mlVote, setMlVote] = useState<string | null>(null);

  // Secret Grinch
  const [grinchPeek, setGrinchPeek] = useState(false);

  // Holiday Wheel
  const [wheelGuessed, setWheelGuessed] = useState<string[]>(["J", "L", "E"]);
  const [wheelSpin, setWheelSpin] = useState<number | "COAL">(500);

  // Price is Right
  const [priceGuess, setPriceGuess] = useState("65");
  const [priceLocked, setPriceLocked] = useState(false);

  // Generator
  const [genTopic, setGenTopic] = useState<string>("funny");
  const [genPreview, setGenPreview] = useState(() => generateMcQuestions("funny", 3));

  useEffect(() => {
    setGenPreview(generateMcQuestions(genTopic, 3));
  }, [genTopic]);

  const curMc = DEMO_MC[mcIdx];
  const curBuzz = DEMO_BUZZ[buzzIdx];

  function handleMcAnswer(choice: number) {
    if (mcPick !== null) return;
    sfx.unlock();
    sfx.tick();
    setMcPick(choice);
    setTimeout(() => {
      setMcRevealed(true);
      if (choice === curMc.correct) {
        sfx.correct();
        setMyScore((s) => s + 250);
      } else {
        sfx.wrong();
      }
    }, 300);
  }

  return (
    <Stage theme="pine">
      <Header
        right={
          <>
            <Link href="/join" className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-cream-100/85 hover:text-white hover:bg-white/10 transition">
              Join PIN
            </Link>
            <Link href="/redeem" className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-cream-100/85 hover:text-white hover:bg-white/10 transition">
              Activate
            </Link>
            <Link href="/dashboard" className="btn btn-gold text-xs sm:text-sm !px-4 !py-1.5">
              My Studio
            </Link>
          </>
        }
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-24">
        {/* Compact Hero — ONLY ONE Buy on Etsy button on the page */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 pb-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-300">
              🎄 Interactive Live Simulator
            </span>
            <h1 className="font-display text-3xl md:text-4xl text-cream-50 mt-1">
              Test All 9 Christmas Games Live
            </h1>
            <p className="text-cream-100/75 text-sm mt-1">
              Click any game tab below to try the <b>TV screen</b> + <b>phone controller</b> together.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={BRAND.etsy}
              target="_blank"
              rel="noreferrer"
              style={{ backgroundColor: "#F1641E", color: "#FFFFFF" }}
              className="btn text-sm font-extrabold px-6 py-3 shadow-lg hover:brightness-110 border border-white/25"
            >
              <RiShoppingBag3Line className="size-4" /> Buy on Etsy
            </a>
            <Link href="/redeem" className="btn btn-ghost text-sm !py-2.5">
              <RiKey2Line className="size-4" /> Activate Order
            </Link>
          </div>
        </div>

        {/* TOP GAME TAB BAR */}
        <div className="rounded-2xl bg-black/35 border border-white/15 p-1.5 mb-6">
          <div className="flex items-center gap-1.5 overflow-x-auto lg:flex-wrap lg:overflow-visible [scrollbar-width:none]">
            {DEMO_TABS.map((t) => {
              const active = mode === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    sfx.unlock();
                    sfx.tick();
                    setMode(t.id);
                  }}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-bold transition whitespace-nowrap ${
                    active
                      ? "bg-gradient-to-b from-cran-500 to-cran-600 text-white shadow-md ring-1 ring-gold-400/80"
                      : "text-cream-100/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <span>{t.emoji}</span>
                  <span>{t.label}</span>
                  {t.isNew && (
                    <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-full bg-gold-400 text-ink leading-none">
                      New
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {mode === "generator" ? (
          <div className="card p-6 md:p-8 max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cream-200 pb-4">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-cran-600 text-white px-3 py-0.5 text-xs font-bold uppercase">
                  <RiMagicLine className="size-3.5" /> Host Studio Feature
                </span>
                <h2 className="font-display text-2xl md:text-3xl text-pine-800 mt-1">
                  Instant Question Generator
                </h2>
              </div>
              <button
                onClick={() => {
                  sfx.unlock();
                  sfx.reveal();
                  setGenPreview(generateMcQuestions(genTopic, 3));
                }}
                className="btn btn-gold text-sm"
              >
                <RiRefreshLine className="size-4" /> Shuffle Questions
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
              {GEN_TOPICS.filter((t) => t.formats.includes("mc")).map((t) => (
                <button
                  key={t.id}
                  onClick={() => setGenTopic(t.id)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border-2 text-left text-xs font-bold leading-snug transition ${
                    genTopic === t.id ? "border-cran-600 bg-cran-600 text-white" : "border-cream-200 bg-cream-50 text-ink"
                  }`}
                >
                  <span className="text-lg shrink-0">{t.emoji}</span>
                  <span className="line-clamp-2">{t.label}</span>
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-3">
              {genPreview.map((q, i) => (
                <div key={i} className="rounded-2xl bg-pine-900 text-white p-4">
                  <p className="font-serif text-base">{i + 1}. {q.q}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2.5">
                    {q.options.map((opt, idx) => (
                      <div key={idx} className={`rounded-xl px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 ${idx === q.correct ? "bg-cran-600 ring-1 ring-white" : "bg-white/10 text-white/80"}`}>
                        <span className="leading-tight">{opt}</span>
                        {idx === q.correct && <RiCheckLine className="size-3.5 ml-auto shrink-0" />}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Split-Screen TV + Phone Simulator */
          <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
            {/* LEFT: TV HOST VIEW */}
            <div className="rounded-3xl bg-pine-950/90 border-2 border-white/20 shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 bg-black/40 border-b border-white/12">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cran-600 text-white px-3 py-0.5 text-xs font-bold">
                  <RiTv2Line className="size-3.5" /> TV Screen
                </span>
                <div className="flex items-center gap-2.5">
                  <div className="flex -space-x-2">
                    <AvatarBadge id={myAvatar} size="xs" />
                    <AvatarBadge id="rudolph" size="xs" />
                    <AvatarBadge id="elf_boy" size="xs" />
                  </div>
                  <span className="text-xs font-bold text-gold-300">PIN: 1225</span>
                </div>
              </div>

              <div className="p-6 min-h-[410px] flex flex-col justify-between bg-gradient-to-b from-pine-800/80 to-pine-950">
                {mode === "bingo" && (
                  <div className="space-y-4 text-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
                      🎱 Live Christmas Bingo · {bingoDrawn.length} Drawn
                    </span>
                    {bingoWon && (
                      <div className="pop rounded-2xl bg-cran-600 border-2 border-gold-400 p-3 font-display text-2xl text-white">
                        🎉 BINGO! {myName} Wins! (+500 pts)
                      </div>
                    )}
                    <div className="card p-6 max-w-sm mx-auto">
                      <div className="text-6xl">{DEMO_BINGO_CARD[bingoDrawn[bingoDrawn.length - 1]]?.emoji}</div>
                      <h2 className="font-display text-3xl text-pine-900 mt-2">
                        {DEMO_BINGO_CARD[bingoDrawn[bingoDrawn.length - 1]]?.label}
                      </h2>
                    </div>
                    <button
                      onClick={() => {
                        sfx.unlock();
                        sfx.reveal();
                        const pool = DEMO_BINGO_CARD.map((_, i) => i).filter((i) => !bingoDrawn.includes(i));
                        if (!pool.length) return;
                        setBingoDrawn([...bingoDrawn, pool[Math.floor(Math.random() * pool.length)]]);
                      }}
                      className="btn btn-gold text-base px-8"
                    >
                      🎱 Draw Next Holiday Tile
                    </button>
                    <div className="flex flex-wrap justify-center gap-1.5">
                      {bingoDrawn.slice().reverse().slice(0, 8).map((idx) => (
                        <span key={idx} className="bg-white/10 px-2.5 py-1 rounded-lg text-xs font-bold">
                          {DEMO_BINGO_CARD[idx]?.emoji} {DEMO_BINGO_CARD[idx]?.label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {mode === "mostlikely" && (
                  <div className="space-y-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
                      🕵️ Most Likely To · Live Room Vote
                    </span>
                    <div className="card p-6 text-center">
                      <h2 className="font-serif text-2xl md:text-3xl text-pine-900">
                        &ldquo;Who is most likely to peek at their Christmas presents early?&rdquo;
                      </h2>
                    </div>
                    {mlVote ? (
                      <div className="space-y-2 pop">
                        <div className="rounded-2xl bg-cran-600 border-2 border-gold-400 p-3.5 flex justify-between font-bold text-white">
                          <span>👑 {mlVote}</span>
                          <span>68% of votes</span>
                        </div>
                        <div className="rounded-2xl bg-white/10 p-3 flex justify-between text-sm">
                          <span>2. Dasher Dan</span><span>32%</span>
                        </div>
                        <button onClick={() => setMlVote(null)} className="btn btn-ghost text-xs mt-2">
                          Vote Again
                        </button>
                      </div>
                    ) : (
                      <p className="text-center text-cream-200/80 text-sm py-4">
                        👉 Tap a player on the phone controller to cast your vote!
                      </p>
                    )}
                  </div>
                )}

                {mode === "impostor" && (
                  <div className="space-y-4 text-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
                      🎭 Secret Grinch · Hidden Role Game
                    </span>
                    <div className="card p-7 space-y-3">
                      <span className="inline-block bg-pine-800 text-white text-xs font-bold uppercase px-3 py-1 rounded-full">
                        Category: Holiday Food
                      </span>
                      <div className="text-5xl">🤫🎄👺</div>
                      <h2 className="font-display text-3xl text-pine-900">Who is the Secret Grinch?</h2>
                      <p className="text-sm text-ink/75 max-w-md mx-auto">
                        Everyone gets the secret word on their phone except <b>1 Secret Grinch</b>. Tap the card on the phone to peek your secret role!
                      </p>
                    </div>
                  </div>
                )}

                {mode === "wheel" && (
                  <div className="space-y-4 text-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
                      🎡 Holiday Wheel · Classic Song
                    </span>
                    <div className="rounded-2xl bg-black/35 border-2 border-gold-400/60 p-5 flex flex-wrap justify-center gap-x-5 gap-y-2">
                      {DEMO_WHEEL_PHRASE.split(" ").map((w, wi) => (
                        <div key={wi} className="flex gap-1">
                          {w.split("").map((ch, ci) => {
                            const open = wheelGuessed.includes(ch);
                            return (
                              <span key={ci} className={`w-8 h-10 rounded-lg grid place-items-center font-block text-xl ${open ? "bg-cream-50 text-pine-900" : "bg-pine-800 border border-white/30 text-transparent"}`}>
                                {open ? ch : "_"}
                              </span>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap justify-center items-center gap-3">
                      <button
                        onClick={() => {
                          sfx.unlock();
                          sfx.tick();
                          const opts: (number | "COAL")[] = [200, 300, 500, 750, 1000, "COAL"];
                          setWheelSpin(opts[Math.floor(Math.random() * opts.length)]);
                        }}
                        className="btn btn-cran text-sm border border-gold-400"
                      >
                        🎡 Spin Wheel
                      </button>
                      <span className="font-block text-xl text-gold-300">
                        {wheelSpin === "COAL" ? "🪨 COAL!" : `${wheelSpin} PTS`}
                      </span>
                    </div>
                    <div className="flex flex-wrap justify-center gap-1">
                      {"AEIOUSTNRGWHLY".split("").map((l) => (
                        <button
                          key={l}
                          disabled={wheelGuessed.includes(l)}
                          onClick={() => {
                            sfx.unlock();
                            if (DEMO_WHEEL_PHRASE.includes(l)) { sfx.correct(); setMyScore((s) => s + 200); }
                            else sfx.wrong();
                            setWheelGuessed([...wheelGuessed, l]);
                          }}
                          className={`w-8 h-8 rounded-lg font-block text-sm transition ${wheelGuessed.includes(l) ? "bg-white/10 text-white/45 line-through" : "bg-cream-100 text-pine-900 hover:bg-gold-400"}`}
                        >
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {mode === "price" && (
                  <div className="space-y-4 text-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
                      💰 Price is Right · Holiday Edition
                    </span>
                    <div className="card p-6 space-y-2">
                      <div className="text-6xl">🚂</div>
                      <h2 className="font-serif text-2xl text-pine-900">Electric Around-the-Tree Christmas Train Set</h2>
                      <p className="text-xs text-ink/60">Real smoke, headlight &amp; holiday sounds</p>
                      {priceLocked && (
                        <div className="pop mt-3 inline-block bg-cran-600 text-white font-block text-4xl px-6 py-2 rounded-2xl border-2 border-gold-400">
                          Actual Price: $68
                        </div>
                      )}
                    </div>
                    {priceLocked ? (
                      <div className="flex justify-center gap-3 items-center">
                        <span className="text-sm text-gold-300 font-bold">
                          Your guess: ${priceGuess} {Number(priceGuess) <= 68 ? "🎉 Under & Close! (+300 pts)" : "Over $68!"}
                        </span>
                        <button onClick={() => setPriceLocked(false)} className="btn btn-ghost text-xs">Try Again</button>
                      </div>
                    ) : (
                      <p className="text-sm text-cream-200/80">👉 Enter your dollar guess on the phone controller!</p>
                    )}
                  </div>
                )}

                {mode === "mc" && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase text-gold-300">Trivia · Q{mcIdx + 1}/{DEMO_MC.length}</span>
                      <span className="rounded-full bg-cran-600 text-white font-block px-3 py-0.5 text-xs">⏱ 18s</span>
                    </div>
                    <div className="card p-6 text-center">
                      <h2 className="font-serif text-2xl text-pine-900">{curMc.q}</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2.5 mt-4">
                      {curMc.options.map((opt, k) => {
                        const S = OPTION_STYLE[k];
                        const isRight = k === curMc.correct;
                        return (
                          <div
                            key={k}
                            onClick={() => handleMcAnswer(k)}
                            className={`cursor-pointer rounded-2xl px-4 py-3.5 flex items-center gap-2.5 font-bold transition ${S.bg} ${S.text} ${mcRevealed && !isRight ? "opacity-35" : ""} ${mcRevealed && isRight ? "ring-4 ring-white" : ""}`}
                          >
                            <span>{S.sym}</span><span>{opt}</span>
                          </div>
                        );
                      })}
                    </div>
                    {mcRevealed && (
                      <div className="mt-4 flex items-center justify-between gap-2 bg-white/10 rounded-2xl p-3">
                        <p className="text-xs text-white">💡 {curMc.note}</p>
                        <button onClick={() => { setMcPick(null); setMcRevealed(false); setMcIdx((i) => (i + 1) % DEMO_MC.length); }} className="btn btn-gold text-xs !py-1.5">Next ▶</button>
                      </div>
                    )}
                  </div>
                )}

                {mode === "top" && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase text-gold-300">Family Feud · Click tiles to reveal</span>
                      <span className="font-block text-lg text-white">Bank: {feudRevealed.reduce((s, idx) => s + DEMO_FEUD.answers[idx].points, 0)}</span>
                    </div>
                    <div className="card p-4 text-center mb-3">
                      <h2 className="font-serif text-xl text-pine-900">{DEMO_FEUD.q}</h2>
                    </div>
                    <div className="space-y-2">
                      {DEMO_FEUD.answers.map((ans, idx) =>
                        feudRevealed.includes(idx) ? (
                          <div key={idx} className="flip rounded-xl bg-cran-600 text-white px-4 py-2.5 flex justify-between font-bold text-sm">
                            <span>{idx + 1}. {ans.text}</span>
                            <span className="bg-white text-cran-700 px-2 rounded font-block">{ans.points}</span>
                          </div>
                        ) : (
                          <button key={idx} onClick={() => { sfx.unlock(); sfx.reveal(); setFeudRevealed([...feudRevealed, idx]); }} className="w-full rounded-xl bg-pine-800 hover:bg-cran-600 border border-white/25 text-white py-2.5 font-block text-sm">
                            Reveal #{idx + 1}
                          </button>
                        )
                      )}
                    </div>
                    <div className="mt-3 flex justify-between items-center">
                      <div className="flex gap-1.5">
                        {[0, 1, 2].map((k) => (
                          <span key={k} className={`w-8 h-8 rounded-lg grid place-items-center font-block ${k < feudStrikes ? "bg-cran-600 text-white" : "bg-black/30 text-white/25"}`}>✕</span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => { sfx.unlock(); sfx.wrong(); setFeudStrikes((s) => Math.min(3, s + 1)); }} className="btn btn-cran text-xs !py-1.5">✕ Strike</button>
                        <button onClick={() => { setFeudRevealed([]); setFeudStrikes(0); }} className="btn btn-ghost text-xs !py-1.5">Reset</button>
                      </div>
                    </div>
                  </div>
                )}

                {mode === "board" && (
                  <div>
                    <span className="text-xs font-bold uppercase text-gold-300 block mb-3">Christmas Jeopardy · Pick a tile</span>
                    {boardActive === null ? (
                      <div className="grid grid-cols-2 gap-3">
                        {DEMO_BOARD.map((item, idx) => (
                          <div key={idx} className="space-y-1.5">
                            <div className="rounded-lg bg-cran-600 text-white font-bold text-center py-1.5 text-xs">{item.cat}</div>
                            <button
                              disabled={boardUsed.includes(idx)}
                              onClick={() => { sfx.unlock(); sfx.tick(); setBoardActive(idx); setBoardShowAns(false); setBoardBuzzed(false); }}
                              className={`w-full rounded-xl border-2 py-6 font-block text-3xl ${boardUsed.includes(idx) ? "border-white/10 bg-black/20 text-white/20" : "border-white/30 bg-pine-800 text-gold-300 hover:bg-cran-600 hover:text-white"}`}
                            >
                              {boardUsed.includes(idx) ? "✓" : item.pts}
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center space-y-3">
                        <div className="card p-6"><h3 className="font-serif text-2xl text-pine-900">{DEMO_BOARD[boardActive].q}</h3></div>
                        {boardShowAns && <div className="flip rounded-xl bg-cran-600 text-white p-3 font-display text-2xl">{DEMO_BOARD[boardActive].a}</div>}
                        {boardBuzzed && <div className="pop text-sm font-bold text-gold-300">🔔 {myName} buzzed in first!</div>}
                        <div className="flex justify-center gap-2">
                          {!boardShowAns && <button onClick={() => { sfx.unlock(); sfx.reveal(); setBoardShowAns(true); setMyScore((s) => s + DEMO_BOARD[boardActive].pts); }} className="btn btn-gold text-xs">Reveal Answer</button>}
                          <button onClick={() => { setBoardUsed([...boardUsed, boardActive]); setBoardActive(null); }} className="btn btn-ghost text-xs">← Board</button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {mode === "buzzer" && (
                  <div className="text-center space-y-3">
                    <span className="text-xs font-bold uppercase text-gold-300">Speed Buzzer · Clue {buzzIdx + 1}/{DEMO_BUZZ.length}</span>
                    <div className="card p-7">
                      <div className="text-5xl">{curBuzz.q}</div>
                      <p className="mt-2 text-xs font-bold uppercase text-cran-600">{curBuzz.hint}</p>
                    </div>
                    {buzzedIn && <div className="pop text-sm font-bold text-gold-300">🔔 {myName} buzzed first!</div>}
                    {buzzShowAns && <div className="flip rounded-xl bg-white text-pine-900 p-3 font-display text-2xl">{curBuzz.a}</div>}
                    <div className="flex justify-center gap-2">
                      {!buzzShowAns && <button onClick={() => { sfx.unlock(); sfx.reveal(); setBuzzShowAns(true); }} className="btn btn-gold text-xs">Reveal</button>}
                      <button onClick={() => { setBuzzIdx((i) => (i + 1) % DEMO_BUZZ.length); setBuzzedIn(false); setBuzzShowAns(false); }} className="btn btn-ghost text-xs">Next Clue ▶</button>
                    </div>
                  </div>
                )}

                <div className="mt-5 pt-3 border-t border-white/12 flex flex-wrap items-center justify-between gap-2 text-xs text-white/80">
                  <span className="inline-flex items-center gap-1.5 font-bold"><RiTrophyLine className="size-3.5 text-gold-300" /> Scoreboard</span>
                  <span className="bg-cran-600 text-white px-3 py-1 rounded-full font-bold">1. {myName}: {myScore} pts</span>
                </div>
              </div>
            </div>

            {/* RIGHT: PHONE CONTROLLER */}
            <div className="mx-auto w-full max-w-[340px] rounded-[2.25rem] bg-pine-950 border-[5px] border-white/25 shadow-2xl overflow-hidden">
              <div className="bg-black/40 px-4 py-2.5 flex items-center justify-between border-b border-white/12">
                <div className="flex items-center gap-2">
                  <AvatarBadge id={myAvatar} size="sm" />
                  <div>
                    <div className="font-bold text-xs text-white">{myName}</div>
                    <div className="text-[10px] text-white/65">{getAvatar(myAvatar).name}</div>
                  </div>
                </div>
                <span className="rounded-full bg-cran-600 text-white font-block px-2.5 py-0.5 text-xs">{myScore} pts</span>
              </div>

              <div className="p-3.5 space-y-3">
                <div className="rounded-2xl bg-white/8 p-2.5 border border-white/10">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold-300 block mb-1.5">
                    🎭 Switch Avatar (20)
                  </span>
                  <div className="grid grid-cols-5 gap-1 max-h-20 overflow-y-auto">
                    {AVATARS.map((av) => (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => { sfx.unlock(); sfx.join(); setMyAvatar(av.id); }}
                        className={`p-1 rounded-lg flex justify-center ${myAvatar === av.id ? "bg-cran-600 ring-1 ring-gold-400" : "bg-black/25 opacity-80"}`}
                      >
                        <AvatarBadge id={av.id} size="xs" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-pine-900/90 border border-white/12 p-3.5 min-h-[260px] flex flex-col justify-center">
                  {mode === "bingo" ? (
                    <div className="space-y-2">
                      <div className="grid grid-cols-5 gap-1">
                        {Array.from({ length: 25 }).map((_, pos) => {
                          const isFree = pos === 12;
                          const itemIdx = pos < 12 ? pos : pos - 1;
                          const it = isFree ? { emoji: "⭐", label: "FREE" } : DEMO_BINGO_CARD[itemIdx];
                          const marked = isFree || bingoMarked.includes(pos);
                          return (
                            <button
                              key={pos}
                              onClick={() => {
                                if (isFree) return;
                                setBingoMarked((m) => (m.includes(pos) ? m.filter((x) => x !== pos) : [...m, pos]));
                              }}
                              className={`aspect-square rounded-lg flex flex-col items-center justify-center p-0.5 border text-center ${
                                marked ? "bg-cran-600 text-white border-gold-400" : "bg-cream-50 text-pine-900 border-cream-200"
                              }`}
                            >
                              <span className="text-sm leading-none">{it?.emoji}</span>
                              <span className="text-[7px] font-bold truncate w-full">{it?.label}</span>
                            </button>
                          );
                        })}
                      </div>
                      <button
                        onClick={() => { sfx.unlock(); sfx.fanfare(); setBingoWon(true); setMyScore((s) => s + 500); }}
                        className="btn btn-gold w-full text-xs !py-2"
                      >
                        🎉 Test Call BINGO!
                      </button>
                    </div>
                  ) : mode === "mostlikely" ? (
                    <div className="space-y-2">
                      <p className="text-center text-[11px] font-bold uppercase text-gold-300">Tap who you vote for:</p>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { name: "Uncle Mike", av: "santa" },
                          { name: "Dasher Dan", av: "rudolph" },
                          { name: "Holly", av: "mrs_claus" },
                          { name: "Jingle Jess", av: myAvatar },
                        ].map((p) => (
                          <button
                            key={p.name}
                            onClick={() => { sfx.unlock(); sfx.correct(); setMlVote(p.name); }}
                            className={`rounded-xl p-2.5 flex flex-col items-center gap-1 border ${mlVote === p.name ? "bg-cran-600 border-gold-400" : "bg-white/10 border-white/15"}`}
                          >
                            <AvatarBadge id={p.av} size="sm" />
                            <span className="text-xs font-bold text-white">{p.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : mode === "impostor" ? (
                    <button
                      onClick={() => { sfx.unlock(); sfx.tick(); setGrinchPeek((v) => !v); }}
                      className={`w-full rounded-2xl p-5 text-center border-2 transition ${grinchPeek ? "bg-cran-600 border-gold-400 text-white" : "bg-cream-50 border-gold-400 text-pine-900"}`}
                    >
                      {!grinchPeek ? (
                        <>
                          <div className="text-4xl">🫣</div>
                          <p className="font-display text-xl mt-2">Tap to Peek Role</p>
                          <p className="text-xs opacity-70 mt-1">Keep your screen hidden!</p>
                        </>
                      ) : (
                        <>
                          <div className="text-4xl">👺</div>
                          <p className="font-display text-xl mt-1">YOU ARE THE GRINCH!</p>
                          <p className="text-xs opacity-90 mt-1">Blend in &amp; guess the secret word!</p>
                        </>
                      )}
                    </button>
                  ) : mode === "price" ? (
                    <div className="space-y-3 text-center">
                      <p className="text-xs font-bold uppercase text-gold-300">Enter Price Guess ($)</p>
                      <input
                        type="number"
                        className="input text-center font-block text-2xl"
                        value={priceGuess}
                        onChange={(e) => setPriceGuess(e.target.value)}
                      />
                      <button
                        onClick={() => { sfx.unlock(); sfx.correct(); setPriceLocked(true); setMyScore((s) => s + 300); }}
                        className="btn btn-gold w-full text-sm"
                      >
                        💰 Lock In ${priceGuess || "0"}
                      </button>
                    </div>
                  ) : mode === "mc" ? (
                    <div className="grid grid-cols-2 gap-2">
                      {curMc.options.map((opt, k) => {
                        const S = OPTION_STYLE[k];
                        return (
                          <button key={k} onClick={() => handleMcAnswer(k)} className={`rounded-xl ${S.bg} ${S.text} p-3 flex flex-col items-center justify-center min-h-20 font-bold text-xs`}>
                            <span className="text-xl">{S.sym}</span>
                            <span className="mt-1">{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-2">
                      <p className="text-[11px] font-bold uppercase text-white/75 mb-3">
                        <RiSmartphoneLine className="inline size-3.5 mr-1" /> Live Phone Buzzer
                      </p>
                      <button
                        onClick={() => {
                          sfx.unlock();
                          sfx.buzz();
                          if (mode === "buzzer") setBuzzedIn(true);
                          if (mode === "board") setBoardBuzzed(true);
                          setMyScore((s) => s + 50);
                        }}
                        className="w-40 h-40 mx-auto rounded-full bg-cran-600 border-8 border-cran-500 shadow-[0_10px_0_#6e1220] active:translate-y-1.5 font-block text-3xl text-white grid place-items-center"
                      >
                        BUZZ!
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </Stage>
  );
}

export default function DemoPage() {
  return (
    <Suspense>
      <DemoContent />
    </Suspense>
  );
}
