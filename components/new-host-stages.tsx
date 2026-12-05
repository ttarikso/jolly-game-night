"use client";
import { useState } from "react";
import type {
  BingoData,
  MostLikelyData,
  ImpostorData,
  WheelData,
  PriceData,
} from "@/lib/types";
import type { PPlayer } from "@/lib/protocol";
import type { HostState } from "@/app/host/[id]/page";
import { AvatarBadge } from "@/lib/avatars";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

// ------------------------------------------------------------------ 1. Live Bingo TV Stage
export function BingoStage({
  st,
  data,
  players,
  onDraw,
  onNewRound,
}: {
  st: HostState;
  data: BingoData;
  players: PPlayer[];
  onDraw: () => void;
  onNewRound: () => void;
}) {
  const items = data.items || [];
  const drawn = st.bingoDrawn || [];
  const winners = st.bingoWinners || [];
  const lastIdx = drawn.length ? drawn[drawn.length - 1] : null;
  const lastItem = lastIdx != null ? items[lastIdx] : null;
  const remaining = items.length - drawn.length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-gold-300">
          🎱 Live Christmas Bingo · Round {st.bingoRound || 1} · {drawn.length} / {items.length} Drawn
        </span>
        <span className="text-sm text-cream-200">{players.length} players with unique cards</span>
      </div>

      {winners.length > 0 && (
        <div className="pop rounded-3xl bg-cran-600 border-4 border-gold-400 p-5 text-center shadow-2xl">
          <p className="font-display text-4xl text-white">🎉 BINGO WINNER! 🎉</p>
          <div className="mt-3 flex flex-wrap justify-center gap-3">
            {winners.map((pid) => {
              const p = st.players[pid];
              return (
                <div key={pid} className="inline-flex items-center gap-3 bg-white text-pine-900 rounded-2xl px-5 py-2.5 font-bold text-2xl shadow">
                  <AvatarBadge id={p?.avatar} size="md" />
                  <span>{p?.name || "Player"} (+500 pts)</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="card p-6 md:p-8 text-center">
        {lastItem ? (
          <div className="pop">
            <span className="text-xs font-bold uppercase tracking-widest text-cran-600">Latest Drawn Tile</span>
            <div className="text-7xl md:text-8xl my-3">{lastItem.emoji}</div>
            <h2 className="font-display text-4xl md:text-6xl text-pine-900">{lastItem.label}</h2>
          </div>
        ) : (
          <div className="py-6">
            <div className="text-6xl mb-3">🎱🎄</div>
            <h2 className="font-serif text-3xl text-pine-900">Ready to Draw the First Tile!</h2>
            <p className="text-ink/70 mt-2">Every player already has a unique 5×5 Bingo card on their phone.</p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          className="btn btn-gold text-xl px-10 py-4 shadow-xl"
          disabled={remaining <= 0}
          onClick={onDraw}
        >
          {remaining > 0 ? `🎱 Draw Next Tile (${remaining} left)` : "All Tiles Drawn!"}
        </button>
        <button className="btn btn-ghost text-base px-6" onClick={onNewRound}>
          🔄 New Bingo Round
        </button>
      </div>

      {drawn.length > 0 && (
        <div className="rounded-3xl bg-black/25 border border-white/15 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-gold-300 mb-3">
            Called Tiles History ({drawn.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {drawn.slice().reverse().map((idx, pos) => {
              const it = items[idx];
              if (!it) return null;
              return (
                <span
                  key={idx}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-bold ${
                    pos === 0 ? "bg-cran-600 text-white ring-2 ring-gold-400" : "bg-white/10 text-cream-100"
                  }`}
                >
                  <span>{it.emoji}</span>
                  <span>{it.label}</span>
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ 2. Most Likely To TV Stage
export function MostLikelyStage({
  st,
  data,
  players,
  onReveal,
  onNext,
}: {
  st: HostState;
  data: MostLikelyData;
  players: PPlayer[];
  onReveal: () => void;
  onNext: () => void;
}) {
  const prompt = data.prompts[st.i];
  const votes = st.votes || {};
  const voteCount = Object.keys(votes).length;
  const reveal = st.phase === "reveal";

  const tally: Record<string, number> = {};
  for (const target of Object.values(votes)) {
    tally[target] = (tally[target] || 0) + 1;
  }
  const ranked = Object.entries(tally)
    .map(([pid, count]) => ({ p: st.players[pid], pid, count }))
    .filter((x) => x.p)
    .sort((a, b) => b.count - a.count);
  const topCount = ranked[0]?.count || 0;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-gold-300">
          🕵️ Most Likely To · Prompt {st.i + 1} of {data.prompts.length}
        </span>
        {!reveal && (
          <span className="text-cream-200 font-semibold">
            {voteCount} / {players.length} voted
          </span>
        )}
      </div>

      <div className="card p-8 md:p-10 text-center">
        <span className="inline-block rounded-full bg-cran-600/10 text-cran-700 font-bold text-xs uppercase px-3 py-1 mb-3">
          Vote on Your Phone!
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-pine-900 leading-tight">{prompt?.text}</h2>
      </div>

      {reveal ? (
        <div className="space-y-3">
          {ranked.length === 0 ? (
            <p className="text-center text-cream-200/80 text-xl py-6">No votes submitted this round!</p>
          ) : (
            ranked.slice(0, 6).map((row, idx) => {
              const pct = voteCount ? Math.round((row.count / voteCount) * 100) : 0;
              const isWinner = row.count === topCount;
              return (
                <div
                  key={row.pid}
                  className={`pop rounded-2xl p-4 flex items-center gap-4 border-2 ${
                    isWinner
                      ? "bg-cran-600 text-white border-gold-400 shadow-xl"
                      : "bg-white/10 text-cream-50 border-white/15"
                  }`}
                >
                  <AvatarBadge id={row.p.avatar} size="md" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-xl font-bold">
                      <span className="truncate">
                        {isWinner ? "👑 " : `${idx + 1}. `}
                        {row.p.name}
                      </span>
                      <span className="font-block ml-3">
                        {row.count} vote{row.count === 1 ? "" : "s"} ({pct}%)
                      </span>
                    </div>
                    <div className="h-3 rounded-full bg-black/25 mt-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${isWinner ? "bg-gold-400" : "bg-white/60"}`}
                        style={{ width: `${Math.max(8, pct)}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
        <div className="rounded-2xl bg-black/20 border border-white/15 p-5 text-center">
          <p className="text-lg text-cream-100">
            Everyone pick a player on your phone!
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-3">
            {players.map((p) => {
              const done = Boolean(votes[p.id]);
              return (
                <span
                  key={p.id}
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${
                    done ? "bg-pine-600 text-white" : "bg-white/10 text-cream-200/70"
                  }`}
                >
                  <AvatarBadge id={p.avatar} size="xs" />
                  {p.name} {done ? "✓" : "…"}
                </span>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex justify-center gap-3 pt-2">
        {!reveal ? (
          <button className="btn btn-gold text-xl px-10 py-3.5" onClick={onReveal}>
            Reveal Results ▶
          </button>
        ) : (
          <button className="btn btn-gold text-xl px-10 py-3.5" onClick={onNext}>
            {st.i + 1 < data.prompts.length ? "Next Prompt ▶" : "Final Podium 🏆"}
          </button>
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ 3. Secret Grinch (Impostor) TV Stage
export function ImpostorStage({
  st,
  data,
  players,
  onOpenVote,
  onReveal,
  onNext,
}: {
  st: HostState;
  data: ImpostorData;
  players: PPlayer[];
  onOpenVote: () => void;
  onReveal: () => void;
  onNext: () => void;
}) {
  const item = data.words[st.i];
  const votes = st.votes || {};
  const voteCount = Object.keys(votes).length;
  const grinch = st.grinchId ? st.players[st.grinchId] : null;

  const tally: Record<string, number> = {};
  for (const target of Object.values(votes)) {
    tally[target] = (tally[target] || 0) + 1;
  }
  const ranked = Object.entries(tally)
    .map(([pid, count]) => ({ p: st.players[pid], pid, count }))
    .filter((x) => x.p)
    .sort((a, b) => b.count - a.count);
  const mostVoted = ranked[0]?.pid;
  const caught = Boolean(mostVoted && mostVoted === st.grinchId);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-gold-300">
          🎭 Secret Grinch · Round {st.i + 1} of {data.words.length}
        </span>
        <span className="text-cream-200 font-semibold">
          Category: <b className="text-white">{item?.category}</b>
        </span>
      </div>

      {st.phase === "q" && (
        <div className="card p-8 md:p-10 text-center space-y-4">
          <span className="inline-block rounded-full bg-pine-800 text-white font-bold text-xs uppercase px-4 py-1">
            Phase 1 · Give Clues
          </span>
          <div className="text-6xl">🤫🎄👺</div>
          <h2 className="font-display text-4xl md:text-5xl text-pine-900">
            Category: {item?.category}
          </h2>
          <p className="text-lg text-ink/80 max-w-2xl mx-auto">
            Check your phone secretly! Everyone has the same Christmas word — except <b>1 Secret Grinch</b>.
            Go around the room giving <b>ONE word clue</b> each, then vote out the Grinch!
          </p>
        </div>
      )}

      {st.phase === "vote" && (
        <div className="card p-8 md:p-10 text-center space-y-4">
          <span className="inline-block rounded-full bg-cran-600 text-white font-bold text-xs uppercase px-4 py-1">
            Phase 2 · Vote on Your Phone!
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-pine-900">
            Who is the Secret Grinch? 👺
          </h2>
          <p className="text-xl font-bold text-cran-600">
            {voteCount} / {players.length} votes in
          </p>
        </div>
      )}

      {st.phase === "reveal" && (
        <div className="space-y-4">
          <div className={`pop rounded-3xl p-8 text-center border-4 shadow-2xl ${caught ? "bg-pine-700 border-gold-400" : "bg-cran-600 border-gold-400"}`}>
            <p className="text-sm font-bold uppercase tracking-widest text-gold-300">
              {caught ? "🎉 The Group Caught the Grinch! (+200 pts)" : "😈 The Secret Grinch Escaped! (+300 pts)"}
            </p>
            <div className="my-4 flex items-center justify-center gap-4">
              <AvatarBadge id={grinch?.avatar} size="xl" />
              <div className="text-left">
                <p className="text-sm text-cream-200">The Secret Grinch was:</p>
                <p className="font-display text-4xl md:text-5xl text-white">{grinch?.name || "Unknown"}</p>
              </div>
            </div>
            <div className="inline-block bg-black/30 rounded-2xl px-6 py-3 mt-2">
              <span className="text-cream-200 text-sm">The Secret Word was: </span>
              <span className="font-display text-3xl text-gold-300 ml-2">{item?.word}</span>
            </div>
          </div>

          {ranked.length > 0 && (
            <div className="rounded-2xl bg-black/25 border border-white/15 p-4 flex flex-wrap gap-2 justify-center">
              {ranked.map((r) => (
                <span key={r.pid} className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl font-semibold">
                  <AvatarBadge id={r.p.avatar} size="xs" />
                  {r.p.name}: <b className="text-gold-300">{r.count}</b>
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="flex justify-center gap-3 pt-2">
        {st.phase === "q" && (
          <button className="btn btn-gold text-xl px-10 py-3.5" onClick={onOpenVote}>
            🗳️ Open Voting on Phones
          </button>
        )}
        {st.phase === "vote" && (
          <button className="btn btn-cran text-xl px-10 py-3.5 border-2 border-gold-400" onClick={onReveal}>
            🎭 Reveal the Grinch!
          </button>
        )}
        {st.phase === "reveal" && (
          <button className="btn btn-gold text-xl px-10 py-3.5" onClick={onNext}>
            {st.i + 1 < data.words.length ? "Next Secret Word ▶" : "Final Podium 🏆"}
          </button>
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ 4. Holiday Wheel TV Stage
const WHEEL_WEDGES: (number | "COAL" | "FREEZE")[] = [
  100, 200, 300, 400, 500, 750, 1000, 250, 350, "COAL", "FREEZE",
];

export function WheelStage({
  st,
  data,
  onSpin,
  onGuessLetter,
  onSolve,
  onNext,
  onAwardSolve,
}: {
  st: HostState;
  data: WheelData;
  onSpin: (val: number | "COAL" | "FREEZE") => void;
  onGuessLetter: (letter: string, activeTeam: number) => void;
  onSolve: () => void;
  onNext: () => void;
  onAwardSolve: (pts: number) => void;
}) {
  const puzzle = data.puzzles[st.i];
  const phrase = (puzzle?.phrase || "").toUpperCase();
  const guessed = st.wheelGuessed || [];
  const solved = !!st.wheelSolved;
  const spinVal = st.wheelSpin ?? null;
  const [spinning, setSpinning] = useState(false);
  const [activeTeam, setActiveTeam] = useState(0);

  function doSpin() {
    if (spinning) return;
    setSpinning(true);
    setTimeout(() => {
      const pick = WHEEL_WEDGES[Math.floor(Math.random() * WHEEL_WEDGES.length)];
      onSpin(pick);
      setSpinning(false);
    }, 650);
  }

  const words = phrase.split(" ");
  const firstBuzzer = st.order[0] ? st.players[st.order[0]] : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold text-gold-300">
          🎡 Holiday Wheel · Puzzle {st.i + 1} of {data.puzzles.length}
        </span>
        <span className="rounded-full bg-cran-600 text-white px-4 py-1 text-sm font-bold uppercase tracking-wider">
          {puzzle?.category}
        </span>
      </div>

      {/* Puzzle Tile Board */}
      <div className="rounded-3xl bg-pine-950/90 border-4 border-gold-400/80 p-6 md:p-8 shadow-2xl">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {words.map((word, wi) => (
            <div key={wi} className="flex gap-1.5">
              {word.split("").map((ch, ci) => {
                const isLetter = /[A-Z]/.test(ch);
                const open = !isLetter || solved || guessed.includes(ch);
                return (
                  <div
                    key={ci}
                    className={`w-10 h-12 md:w-14 md:h-16 rounded-xl grid place-items-center font-block text-2xl md:text-4xl border-2 transition ${
                      !isLetter
                        ? "border-transparent text-gold-300"
                        : open
                        ? "bg-cream-50 text-pine-900 border-gold-400 flip shadow-md"
                        : "bg-pine-800 border-white/30 text-transparent"
                    }`}
                  >
                    {open ? ch : "_"}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Phone Buzzer Alert if someone buzzed to solve */}
      {firstBuzzer && (
        <div className="pop rounded-2xl bg-cran-600 border-2 border-gold-400 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <AvatarBadge id={firstBuzzer.avatar} size="md" />
            <div>
              <p className="text-xs uppercase font-bold text-gold-300">Buzzed to Solve!</p>
              <p className="font-display text-2xl text-white">{firstBuzzer.name}</p>
            </div>
          </div>
          <button className="btn btn-gold text-sm" onClick={() => onAwardSolve(500)}>
            ✓ Solved! (+500 pts)
          </button>
        </div>
      )}

      {/* Wheel Spinner + Team Turn Selector */}
      <div className="rounded-2xl bg-black/25 border border-white/15 p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            className="btn btn-cran text-lg px-6 py-3 border-2 border-gold-400 shadow-lg"
            onClick={doSpin}
            disabled={spinning || solved}
          >
            {spinning ? "🎡 Spinning…" : "🎡 Spin the Wheel!"}
          </button>
          <div className="rounded-2xl bg-white/10 border border-white/20 px-5 py-2.5 text-center min-w-36">
            <span className="block text-[10px] uppercase tracking-wider text-cream-200/75">Current Spin</span>
            <span className="font-block text-2xl text-gold-400">
              {spinning
                ? "…"
                : spinVal === "COAL"
                ? "🪨 COAL!"
                : spinVal === "FREEZE"
                ? "❄️ SKIP TURN"
                : spinVal
                ? `${spinVal} PTS`
                : "Spin first!"}
            </span>
          </div>
        </div>

        {st.teamsMode && st.teams.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs text-cream-200/70 mr-1">Active Turn:</span>
            {st.teams.map((t, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTeam(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  activeTeam === idx ? "bg-gold-400 text-ink shadow" : "bg-white/10 text-cream-100 hover:bg-white/20"
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Interactive A-Z Keyboard */}
      {!solved && (
        <div className="grid grid-cols-9 sm:grid-cols-13 gap-1.5">
          {ALPHABET.map((letter) => {
            const used = guessed.includes(letter);
            const inPhrase = phrase.includes(letter);
            return (
              <button
                key={letter}
                disabled={used}
                onClick={() => onGuessLetter(letter, activeTeam)}
                className={`rounded-xl py-2.5 font-block text-lg transition ${
                  used
                    ? inPhrase
                      ? "bg-pine-600/60 text-white/60"
                      : "bg-black/30 text-white/20"
                    : "bg-cream-100 text-pine-900 hover:bg-gold-400 shadow"
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      )}

      <div className="flex justify-center gap-3 pt-1">
        {!solved && (
          <button className="btn btn-ghost text-base" onClick={onSolve}>
            Reveal Full Puzzle
          </button>
        )}
        <button className="btn btn-gold text-lg px-8" onClick={onNext}>
          {st.i + 1 < data.puzzles.length ? "Next Puzzle ▶" : "Final Podium 🏆"}
        </button>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ 5. Price is Right TV Stage
export function PriceStage({
  st,
  data,
  players,
  onReveal,
  onNext,
}: {
  st: HostState;
  data: PriceData;
  players: PPlayer[];
  onReveal: () => void;
  onNext: () => void;
}) {
  const item = data.items[st.i];
  const guesses = st.guesses || {};
  const count = Object.keys(guesses).length;
  const reveal = st.phase === "reveal";

  const rows = Object.entries(guesses)
    .map(([pid, val]) => ({
      pid,
      p: st.players[pid],
      val,
      over: val > item.price,
      diff: Math.abs(item.price - val),
    }))
    .filter((r) => r.p)
    .sort((a, b) => {
      if (a.over !== b.over) return a.over ? 1 : -1; // Under or exact always beats over
      return a.diff - b.diff;
    });
  const winnerPid = rows[0]?.pid;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-gold-300">
          💰 Price is Right · Item {st.i + 1} of {data.items.length}
        </span>
        {!reveal && (
          <span className="text-cream-200 font-semibold">
            {count} / {players.length} guesses in
          </span>
        )}
      </div>

      <div className="card p-8 text-center">
        <div className="text-7xl md:text-8xl mb-3">{item?.emoji}</div>
        <h2 className="font-serif text-3xl md:text-5xl text-pine-900 leading-tight">{item?.name}</h2>
        {item?.hint && <p className="text-ink/70 mt-2 text-lg">{item.hint}</p>}

        {reveal && (
          <div className="pop mt-6 inline-block rounded-3xl bg-cran-600 text-white px-8 py-4 border-4 border-gold-400 shadow-xl">
            <span className="block text-xs uppercase font-bold tracking-widest text-gold-300">Actual Retail Price</span>
            <span className="font-block text-5xl md:text-6xl">${item?.price}</span>
          </div>
        )}
      </div>

      {reveal ? (
        <div className="space-y-2.5">
          {rows.length === 0 ? (
            <p className="text-center text-cream-200/80 text-xl py-4">No guesses submitted this round!</p>
          ) : (
            rows.map((r) => {
              const isWin = r.pid === winnerPid;
              return (
                <div
                  key={r.pid}
                  className={`pop rounded-2xl px-5 py-3.5 flex items-center justify-between border-2 ${
                    isWin
                      ? "bg-pine-600 text-white border-gold-400 shadow-lg"
                      : "bg-white/10 text-cream-50 border-white/15"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <AvatarBadge id={r.p.avatar} size="sm" />
                    <span className="font-bold text-xl">
                      {isWin ? "🏆 " : ""}
                      {r.p.name}
                    </span>
                    {r.over && (
                      <span className="text-xs bg-cran-600/80 text-white px-2 py-0.5 rounded-full font-bold">
                        OVER
                      </span>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="font-block text-2xl text-gold-300">${r.val}</span>
                    {isWin && <span className="ml-2 text-xs font-bold bg-gold-400 text-ink px-2 py-0.5 rounded-full">+300 pts</span>}
                  </div>
                </div>
              );
            })
          )}
        </div>
      ) : (
        <div className="rounded-2xl bg-black/20 border border-white/15 p-4 text-center text-cream-100">
          Enter your best guess in dollars ($) on your phone — closest without going over wins!
        </div>
      )}

      <div className="flex justify-center gap-3 pt-1">
        {!reveal ? (
          <button className="btn btn-gold text-xl px-10 py-3.5" onClick={onReveal}>
            💰 Reveal Actual Price
          </button>
        ) : (
          <button className="btn btn-gold text-xl px-10 py-3.5" onClick={onNext}>
            {st.i + 1 < data.items.length ? "Next Item ▶" : "Final Podium 🏆"}
          </button>
        )}
      </div>
    </div>
  );
}
