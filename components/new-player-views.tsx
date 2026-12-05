"use client";
import { useMemo, useState } from "react";
import type { PublicState, PPlayer } from "@/lib/protocol";
import { AvatarBadge } from "@/lib/avatars";
import { buildPlayerBingoCard, hasWinningBingoLine } from "@/lib/new-games-data";

// ------------------------------------------------------------------ 1. Live Bingo Phone View
export function BingoPhone({
  pin,
  me,
  state,
  onCallBingo,
}: {
  pin: string;
  me: PPlayer;
  state: PublicState;
  onCallBingo: () => void;
}) {
  const b = state.bingo!;
  const seed = `${pin}-${me.id}-r${b.round}`;
  const card = useMemo(() => buildPlayerBingoCard(b.items.length, seed), [b.items.length, seed]);
  const [marked, setMarked] = useState<Record<string, number[]>>({});
  const [calledRound, setCalledRound] = useState<number>(-1);

  const curMarked = new Set(marked[seed] || []);
  const drawnSet = useMemo(() => new Set(b.drawn), [b.drawn]);
  const canCallBingo = hasWinningBingoLine(card, curMarked, drawnSet);
  const alreadyWon = b.winners.includes(me.id) || calledRound === b.round;
  const lastIdx = b.drawn.length ? b.drawn[b.drawn.length - 1] : null;
  const lastItem = lastIdx != null ? b.items[lastIdx] : null;

  function toggleCell(pos: number) {
    if (pos === 12) return;
    setMarked((prev) => {
      const list = new Set(prev[seed] || []);
      if (list.has(pos)) list.delete(pos);
      else list.add(pos);
      return { ...prev, [seed]: Array.from(list) };
    });
    navigator.vibrate?.(20);
  }

  return (
    <div className="flex-1 flex flex-col p-3 gap-3 max-w-md mx-auto w-full">
      <div className="rounded-2xl bg-black/30 border border-white/15 px-3.5 py-2 flex items-center justify-between text-xs">
        <span className="text-gold-300 font-bold">🎱 Round {b.round}</span>
        <span className="text-cream-100 font-semibold truncate ml-2">
          {lastItem ? `Latest: ${lastItem.emoji} ${lastItem.label}` : "Waiting for first draw…"}
        </span>
      </div>

      {/* 5x5 Card */}
      <div className="grid grid-cols-5 gap-1.5 flex-1">
        {card.map((itemIdx, pos) => {
          const isFree = pos === 12;
          const item = isFree ? { emoji: "⭐", label: "FREE" } : b.items[itemIdx];
          const isMarked = isFree || curMarked.has(pos);
          const isCalled = isFree || drawnSet.has(itemIdx);
          return (
            <button
              key={pos}
              type="button"
              onClick={() => toggleCell(pos)}
              className={`rounded-xl p-1 flex flex-col items-center justify-center text-center border-2 transition active:scale-95 min-h-[62px] ${
                isMarked
                  ? isCalled
                    ? "bg-cran-600 text-white border-gold-400 shadow-md"
                    : "bg-gold-400/80 text-ink border-white"
                  : "bg-cream-50 text-pine-900 border-cream-200"
              }`}
            >
              <span className="text-xl leading-none">{item?.emoji || "🎄"}</span>
              <span className="text-[9px] font-bold leading-tight mt-1 line-clamp-2 w-full">
                {item?.label}
              </span>
            </button>
          );
        })}
      </div>

      {alreadyWon ? (
        <div className="rounded-2xl bg-pine-600 text-white text-center py-3 font-display text-2xl border-2 border-gold-400">
          🎉 BINGO VERIFIED!
        </div>
      ) : (
        <button
          type="button"
          disabled={!canCallBingo}
          onClick={() => {
            setCalledRound(b.round);
            onCallBingo();
            navigator.vibrate?.([80, 40, 120]);
          }}
          className={`btn w-full text-xl py-3.5 transition ${
            canCallBingo
              ? "btn-gold pop shadow-xl ring-4 ring-white"
              : "bg-white/10 text-white/40 cursor-not-allowed"
          }`}
        >
          {canCallBingo ? "🎉 CALL BINGO!" : "Tap called tiles (5 in a row)"}
        </button>
      )}
    </div>
  );
}

// ------------------------------------------------------------------ 2. Most Likely To Phone View
export function MostLikelyPhone({
  me,
  state,
  onVote,
}: {
  me: PPlayer;
  state: PublicState;
  onVote: (targetPid: string) => void;
}) {
  const ml = state.mostlikely!;
  const [picked, setPicked] = useState<{ qKey: string; target: string } | null>(null);
  const voted = picked?.qKey === state.qKey || ml.voted.includes(me.id);

  if (state.phase === "reveal") {
    const winIds = ml.winners || [];
    const winnerNames = winIds.map((id) => state.players.find((p) => p.id === id)?.name).filter(Boolean);
    return (
      <div className="flex-1 grid place-items-center p-6 text-center">
        <div className="pop space-y-3">
          <p className="text-5xl">👑</p>
          <p className="text-sm uppercase tracking-wider text-gold-300 font-bold">Room Voted Most Likely:</p>
          <p className="font-display text-4xl text-white">{winnerNames.join(" & ") || "No votes"}</p>
          <p className="text-cream-200/80 text-sm">Check the TV screen for the full breakdown!</p>
        </div>
      </div>
    );
  }

  if (voted) {
    return (
      <div className="flex-1 grid place-items-center p-6 text-center">
        <div className="space-y-2">
          <p className="text-5xl">🗳️</p>
          <p className="font-serif text-3xl">Vote locked in!</p>
          <p className="text-cream-200/80">Waiting for everyone else to vote…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col p-4 gap-3 max-w-md mx-auto w-full">
      <div className="card p-4 text-center">
        <p className="font-serif text-lg text-pine-900 leading-snug">{ml.prompt}</p>
      </div>
      <p className="text-center text-xs uppercase font-bold tracking-wider text-gold-300">
        Tap who you vote for:
      </p>
      <div className="grid grid-cols-2 gap-2.5 overflow-y-auto pb-4">
        {state.players.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setPicked({ qKey: state.qKey, target: p.id });
              onVote(p.id);
              navigator.vibrate?.(30);
            }}
            className="rounded-2xl bg-white/12 hover:bg-cran-600 border-2 border-white/20 p-3 flex flex-col items-center gap-1.5 active:scale-95 transition"
          >
            <AvatarBadge id={p.avatar} size="md" />
            <span className="font-bold text-sm text-white truncate w-full text-center">{p.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ 3. Secret Grinch Phone View
export function ImpostorPhone({
  me,
  state,
  onVote,
}: {
  me: PPlayer;
  state: PublicState;
  onVote: (targetPid: string) => void;
}) {
  const imp = state.impostor!;
  const isGrinch = imp.grinchId === me.id;
  const [peeking, setPeeking] = useState(false);
  const [picked, setPicked] = useState<{ qKey: string; target: string } | null>(null);
  const voted = picked?.qKey === state.qKey || imp.voted.includes(me.id);

  if (state.phase === "q") {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-5 text-center max-w-md mx-auto w-full gap-4">
        <span className="rounded-full bg-white/15 px-4 py-1 text-xs font-bold uppercase tracking-wider text-gold-300">
          Category: {imp.category}
        </span>

        <button
          type="button"
          onClick={() => setPeeking((v) => !v)}
          className={`w-full rounded-3xl p-8 border-4 shadow-2xl transition ${
            peeking
              ? isGrinch
                ? "bg-cran-600 border-gold-400 text-white"
                : "bg-pine-700 border-gold-400 text-white"
              : "bg-cream-50 border-gold-400 text-pine-900"
          }`}
        >
          {!peeking ? (
            <div className="space-y-2 py-4">
              <div className="text-5xl">🫣</div>
              <p className="font-display text-3xl">Tap to Peek Role</p>
              <p className="text-sm text-ink/70">Make sure nobody is looking at your screen!</p>
            </div>
          ) : isGrinch ? (
            <div className="space-y-2 py-2 pop">
              <div className="text-6xl">👺</div>
              <p className="text-xs uppercase font-bold tracking-widest text-gold-300">SHHH! SECRET ROLE</p>
              <p className="font-display text-3xl">YOU ARE THE SECRET GRINCH!</p>
              <p className="text-sm text-white/90">
                You don&apos;t know the secret word. Listen to everyone&apos;s clues and blend in!
              </p>
              <p className="text-xs text-white/70 pt-2">(Tap again to hide)</p>
            </div>
          ) : (
            <div className="space-y-2 py-2 pop">
              <div className="text-5xl">🎄</div>
              <p className="text-xs uppercase font-bold tracking-widest text-gold-300">THE SECRET WORD IS:</p>
              <p className="font-display text-4xl text-white">{imp.secretWord}</p>
              <p className="text-sm text-white/90">
                Give a clever 1-word clue out loud — don&apos;t make it too obvious for the Grinch!
              </p>
              <p className="text-xs text-white/70 pt-2">(Tap again to hide)</p>
            </div>
          )}
        </button>
      </div>
    );
  }

  if (state.phase === "vote") {
    if (voted) {
      return (
        <div className="flex-1 grid place-items-center p-6 text-center">
          <div className="space-y-2">
            <p className="text-5xl">🗳️</p>
            <p className="font-serif text-3xl">Suspicion locked in!</p>
            <p className="text-cream-200/80">Look at the TV for the big reveal…</p>
          </div>
        </div>
      );
    }
    return (
      <div className="flex-1 flex flex-col p-4 gap-3 max-w-md mx-auto w-full">
        <p className="text-center font-display text-2xl text-gold-300">Who is the Secret Grinch? 👺</p>
        <div className="grid grid-cols-2 gap-2.5 overflow-y-auto pb-4">
          {state.players
            .filter((p) => p.id !== me.id)
            .map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPicked({ qKey: state.qKey, target: p.id });
                  onVote(p.id);
                  navigator.vibrate?.(40);
                }}
                className="rounded-2xl bg-white/12 hover:bg-cran-600 border-2 border-white/20 p-3 flex flex-col items-center gap-1.5 active:scale-95 transition"
              >
                <AvatarBadge id={p.avatar} size="md" />
                <span className="font-bold text-sm text-white truncate w-full text-center">{p.name}</span>
              </button>
            ))}
        </div>
      </div>
    );
  }

  const grinchName = state.players.find((p) => p.id === imp.grinchId)?.name || "Someone";
  return (
    <div className="flex-1 grid place-items-center p-6 text-center">
      <div className="pop space-y-2">
        <p className="text-5xl">{imp.caught ? "🎉" : "😈"}</p>
        <p className="font-display text-3xl text-white">
          {imp.caught ? "Grinch Caught!" : "Grinch Escaped!"}
        </p>
        <p className="text-gold-300 font-bold">
          Grinch: {grinchName} · Word: {imp.secretWord}
        </p>
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ 4. Price is Right Phone View
export function PricePhone({
  me,
  state,
  onGuess,
}: {
  me: PPlayer;
  state: PublicState;
  onGuess: (val: number) => void;
}) {
  const pr = state.price!;
  const [val, setVal] = useState("");
  const [sentKey, setSentKey] = useState("");
  const submitted = sentKey === state.qKey || pr.guessed.includes(me.id);

  if (state.phase === "reveal") {
    const won = pr.winnerId === me.id;
    return (
      <div className="flex-1 grid place-items-center p-6 text-center">
        <div className="pop space-y-3">
          <p className="text-6xl">{won ? "🏆" : pr.emoji}</p>
          <p className="text-sm uppercase font-bold text-gold-300">Actual Price</p>
          <p className="font-block text-5xl text-white">${pr.actualPrice}</p>
          <p className="font-display text-3xl text-gold-300">
            {won ? "You won this round! (+300)" : "Check the TV leaderboard!"}
          </p>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="flex-1 grid place-items-center p-6 text-center">
        <div className="space-y-2">
          <p className="text-5xl">💰</p>
          <p className="font-serif text-3xl">Price locked in!</p>
          <p className="text-cream-200/80">Waiting for the big reveal on TV…</p>
        </div>
      </div>
    );
  }

  return (
    <form
      className="flex-1 flex flex-col justify-center p-5 gap-4 max-w-md mx-auto w-full"
      onSubmit={(e) => {
        e.preventDefault();
        const num = Number(val);
        if (!Number.isFinite(num) || num <= 0) return;
        setSentKey(state.qKey);
        onGuess(Math.round(num * 100) / 100);
        setVal("");
        navigator.vibrate?.(40);
      }}
    >
      <div className="card p-5 text-center">
        <div className="text-5xl mb-2">{pr.emoji}</div>
        <h2 className="font-serif text-xl text-pine-900 leading-snug">{pr.itemName}</h2>
        {pr.hint && <p className="text-xs text-ink/60 mt-1">{pr.hint}</p>}
      </div>
      <label className="block">
        <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
          Your Price Guess (USD $)
        </span>
        <div className="relative mt-1.5">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 font-block text-3xl text-pine-800">$</span>
          <input
            type="number"
            inputMode="decimal"
            step="any"
            min="1"
            max="100000"
            className="input !pl-10 text-3xl font-block text-center"
            placeholder="49"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            required
          />
        </div>
      </label>
      <button type="submit" className="btn btn-gold w-full text-xl py-4 shadow-xl">
        💰 Lock In Price
      </button>
    </form>
  );
}
