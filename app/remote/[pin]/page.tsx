"use client";
import { Suspense, use, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Logo, Stage } from "@/components/ui";
import { openRoom, Room } from "@/lib/realtime";
import type { HostAnswerSheet, PublicState, RemoteAction, ToPlayer } from "@/lib/protocol";
import { FORMAT_INFO } from "@/lib/types";
import { t, useLang } from "@/lib/i18n";

function RemoteInner({ pin }: { pin: string }) {
  const [savedLang] = useLang();
  const sp = useSearchParams();
  const token = sp.get("t") || "";
  const [state, setState] = useState<PublicState | null>(null);
  const [sheet, setSheet] = useState<HostAnswerSheet | null>(null);
  const tr = t(state?.lang || savedLang);
  const [flash, setFlash] = useState("");
  const room = useRef<Room | null>(null);

  useEffect(() => {
    room.current?.close();
    room.current = openRoom(pin, (m) => {
      const msg = m as unknown as ToPlayer;
      if (msg.type === "state") setState(msg.state);
      if (msg.type === "host_sheet" && token && msg.token === token) setSheet(msg.sheet);
    });
    room.current.ready.then(() => {
      room.current?.send({ type: "hello" });
      if (token) room.current?.send({ type: "remote_hello", token });
    });
    return () => room.current?.close();
  }, [pin, token]);

  function send(action: RemoteAction, label: string, arg?: number) {
    if (!token) return;
    room.current?.send({ type: "remote", token, action, arg });
    navigator.vibrate?.(25);
    setFlash(label);
    setTimeout(() => setFlash(""), 900);
  }

  if (!token) {
    return (
      <Stage className="grid place-items-center p-6 text-center">
        <div className="card p-6 max-w-sm space-y-2">
          <p className="font-display text-2xl text-pine-900">{tr.missingTokenTitle}</p>
          <p className="text-sm text-ink/70">{tr.missingTokenSub}</p>
        </div>
      </Stage>
    );
  }

  const fmt = state?.format;
  const phase = state?.phase;
  const firstBuzzer = state?.buzz?.order?.[0]
    ? state.players.find((p) => p.id === state.buzz!.order[0])
    : null;

  return (
    <Stage theme={state?.theme || "pine"} className="flex flex-col min-h-[100dvh] p-4 max-w-md mx-auto w-full">
      <div className="flex items-center justify-between py-2 border-b border-white/15">
        <Logo size="sm" />
        <span className="rounded-full bg-gold-400 text-ink font-block text-xs px-3 py-1">
          REMOTE · {pin}
        </span>
      </div>

      {!state ? (
        <div className="flex-1 grid place-items-center text-center p-6">
          <div className="space-y-2">
            <p className="text-4xl">📱</p>
            <p className="font-serif text-2xl">{tr.connectingTv}</p>
            <p className="text-xs text-cream-200/75">Make sure the Host screen is open for PIN {pin}.</p>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-between py-4 gap-4">
          {/* Live TV Status Card */}
          <div className="rounded-2xl bg-black/30 border border-white/15 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-wider text-gold-300">
                {FORMAT_INFO[state.format]?.name || state.format}
              </span>
              <span className="text-cream-200/80 font-semibold">
                {state.players.length} player{state.players.length === 1 ? "" : "s"}
              </span>
            </div>
            <h1 className="font-display text-2xl text-white leading-tight">{state.title}</h1>
            <p className="text-xs text-cream-100/80">
              {phase === "lobby"
                ? tr.inLobbyReady
                : phase === "end"
                ? tr.finalPodium
                : state.label || `Phase: ${phase}`}
            </p>
            {state.mc && phase === "q" && (
              <p className="text-xs font-bold text-gold-300">
                Answered: {state.mc.answered.length} / {state.players.length}
              </p>
            )}
            {state.mostlikely && phase === "q" && (
              <p className="text-xs font-bold text-gold-300">
                Votes in: {state.mostlikely.voted.length} / {state.players.length}
              </p>
            )}
            {state.impostor && phase === "vote" && (
              <p className="text-xs font-bold text-gold-300">
                Votes in: {state.impostor.voted.length} / {state.players.length}
              </p>
            )}
            {state.price && phase === "q" && (
              <p className="text-xs font-bold text-gold-300">
                Guesses in: {state.price.guessed.length} / {state.players.length}
              </p>
            )}
            {state.bingo && phase === "q" && (
              <p className="text-xs font-bold text-gold-300">
                Drawn: {state.bingo.drawn.length} / {state.bingo.items.length}
              </p>
            )}
            {firstBuzzer && (
              <div className="rounded-xl bg-cran-600 text-white px-3 py-2 text-sm font-bold">
                🔔 Buzzed First: {firstBuzzer.name}
              </div>
            )}
            {flash && (
              <div className="text-center text-xs font-bold text-gold-300 bg-white/10 rounded-lg py-1">
                ✓ {flash}
              </div>
            )}
          </div>

          {/* PRIVATE HOST ANSWER KEY (Visible ONLY on Host Phone Remote) */}
          {phase !== "lobby" && phase !== "end" && (sheet || state.wheel) && (
            (sheet?.topAnswers?.length || sheet?.wheelPhrase || state.wheel?.phrase || sheet?.answer || sheet?.priceActual != null || sheet?.impostorWord) ? (
              <div className="rounded-2xl bg-cream-50 text-pine-950 border-2 border-gold-400 p-4 space-y-2.5 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-cran-600">
                    👀 Host Answer Key (Private)
                  </span>
                </div>

                {/* Family Feud: Tap any answer to flip it on TV! */}
                {fmt === "top" && sheet?.topAnswers && (
                  <div className="space-y-1.5">
                    {sheet.question && <p className="text-xs font-semibold text-ink/75">{sheet.question}</p>}
                    <div className="space-y-1.5">
                      {sheet.topAnswers.map((a, idx) => (
                        <button
                          key={idx}
                          type="button"
                          disabled={a.revealed}
                          onClick={() => send("topReveal", `Revealed #${idx + 1}`, idx)}
                          className={`w-full rounded-xl px-3 py-2 text-left text-xs font-bold flex items-center justify-between gap-2 transition ${
                            a.revealed
                              ? "bg-pine-700/15 text-pine-900/60 line-through"
                              : "bg-pine-900 text-white hover:bg-cran-600 active:scale-[0.98]"
                          }`}
                        >
                          <span className="truncate">
                            {idx + 1}. {a.text}
                          </span>
                          <span className="shrink-0 rounded-md bg-gold-400 text-ink px-2 py-0.5 font-block">
                            {a.revealed ? "✓" : `${a.points} · Flip`}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Holiday Wheel: Full Hidden Phrase */}
                {fmt === "wheel" && (sheet?.wheelPhrase || state.wheel?.phrase) && (
                  <div className="rounded-xl bg-pine-900 text-white p-3 text-center">
                    <p className="text-[10px] uppercase tracking-widest text-gold-300 font-bold">
                      {sheet?.wheelCategory || state.wheel?.category}
                    </p>
                    <p className="font-block text-lg tracking-wide mt-1">
                      {sheet?.wheelPhrase || state.wheel?.phrase}
                    </p>
                  </div>
                )}

                {/* Jeopardy / Buzzer / Trivia Answer */}
                {sheet?.answer && fmt !== "top" && fmt !== "wheel" && (
                  <div className="rounded-xl bg-pine-900 text-white p-3">
                    {sheet.question && <p className="text-[11px] text-cream-200/75 mb-1">{sheet.question}</p>}
                    <p className="font-bold text-base text-gold-300">✓ {sheet.answer}</p>
                  </div>
                )}

                {/* Price is Right Actual Price */}
                {fmt === "price" && sheet?.priceActual != null && (
                  <div className="rounded-xl bg-pine-900 text-white p-3 flex items-center justify-between">
                    <span className="text-xs font-semibold truncate">{sheet.question}</span>
                    <span className="font-block text-xl text-gold-300 shrink-0 ml-2">${sheet.priceActual}</span>
                  </div>
                )}

                {/* Secret Grinch Word + Who is Grinch */}
                {fmt === "impostor" && sheet?.impostorWord && (
                  <div className="rounded-xl bg-pine-900 text-white p-3 text-xs space-y-1">
                    <div>Secret Word: <b className="text-gold-300">{sheet.impostorWord}</b></div>
                    {sheet.impostorGrinch && <div>Secret Grinch: <b className="text-cran-400">{sheet.impostorGrinch}</b></div>}
                  </div>
                )}
              </div>
            ) : null
          )}

          {/* Big Thumb-Friendly Action Buttons */}
          <div className="space-y-3 my-auto">
            {phase === "lobby" && (
              <button
                onClick={() => send("start", "Started")}
                className="btn btn-gold w-full text-xl py-5 shadow-xl"
              >
                {tr.startGame}
              </button>
            )}

            {phase !== "lobby" && phase !== "end" && (
              <>
                {fmt === "bingo" && (
                  <button
                    onClick={() => send("draw", "Drew next tile")}
                    className="btn btn-gold w-full text-xl py-6 shadow-xl"
                  >
                    🎱 Draw Next Bingo Tile
                  </button>
                )}

                {fmt === "mc" && (
                  phase === "q" ? (
                    <button onClick={() => send("reveal", "Revealed answer")} className="btn btn-cran w-full text-xl py-5">
                      Stop Timer &amp; Reveal
                    </button>
                  ) : (
                    <button onClick={() => send("next", "Next")} className="btn btn-gold w-full text-xl py-5">
                      {phase === "reveal" ? "Show Leaderboard ▶" : "Next Question ▶"}
                    </button>
                  )
                )}

                {fmt === "mostlikely" && (
                  phase === "q" ? (
                    <button onClick={() => send("reveal", "Revealed votes")} className="btn btn-gold w-full text-xl py-5">
                      Reveal Votes ▶
                    </button>
                  ) : (
                    <button onClick={() => send("next", "Next prompt")} className="btn btn-gold w-full text-xl py-5">
                      Next Prompt ▶
                    </button>
                  )
                )}

                {fmt === "impostor" && (
                  phase === "q" ? (
                    <button onClick={() => send("openVote", "Opened voting")} className="btn btn-gold w-full text-xl py-5">
                      🗳️ Open Voting on Phones
                    </button>
                  ) : phase === "vote" ? (
                    <button onClick={() => send("reveal", "Revealed Grinch")} className="btn btn-cran w-full text-xl py-5">
                      🎭 Reveal the Grinch!
                    </button>
                  ) : (
                    <button onClick={() => send("next", "Next round")} className="btn btn-gold w-full text-xl py-5">
                      Next Secret Word ▶
                    </button>
                  )
                )}

                {fmt === "price" && (
                  phase === "q" ? (
                    <button onClick={() => send("reveal", "Revealed price")} className="btn btn-gold w-full text-xl py-5">
                      💰 Reveal Actual Price
                    </button>
                  ) : (
                    <button onClick={() => send("next", "Next item")} className="btn btn-gold w-full text-xl py-5">
                      Next Item ▶
                    </button>
                  )
                )}

                {(fmt === "buzzer" || fmt === "board") && (
                  <div className="space-y-3">
                    {firstBuzzer && (
                      <div className="grid grid-cols-2 gap-3">
                        <button onClick={() => send("right", "Marked Right")} className="btn bg-pine-600 text-white text-lg py-5">
                          ✓ Right
                        </button>
                        <button onClick={() => send("wrong", "Marked Wrong")} className="btn btn-cran text-lg py-5">
                          ✕ Wrong
                        </button>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-3">
                      <button onClick={() => send("reveal", "Revealed")} className="btn btn-ghost py-4">
                        Reveal Answer
                      </button>
                      <button onClick={() => send("reopenBuzz", "Buzzers reset")} className="btn btn-ghost py-4">
                        Reset Buzzers
                      </button>
                    </div>
                    <button onClick={() => send("next", fmt === "board" ? "Back to board" : "Next clue")} className="btn btn-gold w-full text-xl py-5">
                      {fmt === "board" ? "← Back to Board" : "Next Clue ▶"}
                    </button>
                  </div>
                )}

                {fmt === "top" && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <button onClick={() => send("strike", "Strike!")} className="btn btn-cran text-lg py-5">
                        ✕ Strike!
                      </button>
                      <button onClick={() => send("reveal", "Revealed all")} className="btn btn-ghost text-base py-5">
                        Show All Tiles
                      </button>
                    </div>
                    <button onClick={() => send("reopenBuzz", "Buzzers reset")} className="btn btn-ghost w-full py-3.5">
                      Reset Buzzers
                    </button>
                    <button onClick={() => send("next", "Next round")} className="btn btn-gold w-full text-xl py-5">
                      Next Round ▶
                    </button>
                  </div>
                )}

                {fmt === "wheel" && (
                  <div className="space-y-3">
                    <button onClick={() => send("reveal", "Revealed puzzle")} className="btn btn-ghost w-full py-4">
                      Reveal Full Puzzle
                    </button>
                    <button onClick={() => send("next", "Next puzzle")} className="btn btn-gold w-full text-xl py-5">
                      Next Puzzle ▶
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Bottom Safe Finish Button */}
          {phase !== "lobby" && phase !== "end" && (
            <button
              onClick={() => {
                if (confirm("End the current game and show the Final Podium?")) send("end", "Finished game");
              }}
              className="btn btn-ghost w-full text-xs !py-2.5 text-cream-200/70"
            >
              {tr.finishShowPodium}
            </button>
          )}
        </div>
      )}
    </Stage>
  );
}

export default function RemotePage({ params }: { params: Promise<{ pin: string }> }) {
  const { pin } = use(params);
  return (
    <Suspense>
      <RemoteInner pin={pin} />
    </Suspense>
  );
}
