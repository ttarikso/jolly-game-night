"use client";
import { use, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { Logo, Stage, LangSwitch } from "@/components/ui";
import { t, useLang, type Lang } from "@/lib/i18n";
import { api, openRoom, Room, siteUrl } from "@/lib/realtime";
import { sfx, setMuted, startMusic, stopMusic } from "@/lib/sound";
import { AvatarBadge } from "@/lib/avatars";
import type {
  Game,
  McData,
  BoardData,
  TopData,
  BuzzerData,
  BingoData,
  MostLikelyData,
  ImpostorData,
  WheelData,
  PriceData,
} from "@/lib/types";
import { PublicState, PPlayer, PTeam, Phase, ToHost, RemoteAction, HostAnswerSheet, TEAM_NAMES, mcPoints } from "@/lib/protocol";
import { McStage, BoardStage, BuzzStage, TopStage, Scoreboard, Podium } from "@/components/host";
import { RemoteModal, SwitchGameModal } from "@/components/HostModals";
import {
  BingoStage,
  MostLikelyStage,
  ImpostorStage,
  WheelStage,
  PriceStage,
} from "@/components/new-host-stages";

export interface HostState {
  pin: string;
  remoteToken?: string;
  phase: Phase;
  teamsMode: boolean;
  teams: PTeam[];
  players: Record<string, PPlayer>;
  i: number; // current question / round index
  qKey: string;
  // mc
  startedAt: number;
  answers: Record<string, { c: number; ms: number }>;
  gained: Record<string, number>;
  // buzz
  buzzOpen: boolean;
  order: string[];
  locked: string[];
  showAnswer: boolean;
  // board
  used: string[];
  cur: { c: number; q: number } | null;
  // top
  revealed: number[];
  strikes: number;
  strikeAnim: number;
  bank: number;
  // bingo
  bingoDrawn?: number[];
  bingoWinners?: string[];
  bingoRound?: number;
  // mostlikely & impostor
  votes?: Record<string, string>;
  grinchId?: string;
  // wheel
  wheelGuessed?: string[];
  wheelSpin?: number | "COAL" | "FREEZE" | null;
  wheelSolved?: boolean;
  // price
  guesses?: Record<string, number>;
  // auto-advance pending after a resolved buzz question
  autoNext?: boolean;
}

const makeToken = () =>
  Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 6);

const fresh = (pin: string, game: Game): HostState => ({
  pin, remoteToken: makeToken(), phase: "lobby", teamsMode: game.format === "top" ? true : game.teams,
  teams: TEAM_NAMES.slice(0, 2).map((name) => ({ name, score: 0 })),
  players: {}, i: 0, qKey: "lobby", startedAt: 0, answers: {}, gained: {},
  buzzOpen: false, order: [], locked: [], showAnswer: false, used: [], cur: null,
  revealed: [], strikes: 0, strikeAnim: 0, bank: 0,
  bingoDrawn: [], bingoWinners: [], bingoRound: 1,
  votes: {}, grinchId: "",
  wheelGuessed: [], wheelSpin: null, wheelSolved: false,
  guesses: {},
});

export default function HostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [lang] = useLang();
  const tr = t(lang);
  const langRef = useRef<Lang>(lang);
  langRef.current = lang;
  const [game, setGame] = useState<Game | null>(null);
  const [err, setErr] = useState("");
  const [st, setSt] = useState<HostState | null>(null);
  const [qr, setQr] = useState("");
  const [muted, setMute] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [modal, setModal] = useState<"remote" | "switch" | null>(null);
  const [now, setNow] = useState(Date.now());
  const room = useRef<Room | null>(null);
  const autoRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stRef = useRef<HostState | null>(null);
  const gameRef = useRef<Game | null>(null);
  const resumedRef = useRef(false);
  const remoteRef = useRef<(action: RemoteAction, arg?: number) => void>(() => {});
  stRef.current = st;
  gameRef.current = game;

  useEffect(() => {
    api<{ game: Game }>(`/api/games/${id}`).then(({ game }) => setGame(game)).catch((e) => setErr(e.message));
  }, [id]);

  // resume a running game after a reload (only once on initial load, never on in-room switch)
  useEffect(() => {
    if (!game || resumedRef.current) return;
    resumedRef.current = true;
    try {
      const saved = localStorage.getItem(`gn_live_${id}`);
      if (saved) {
        const s = JSON.parse(saved) as HostState & { savedAt: number };
        if (Date.now() - s.savedAt < 1000 * 60 * 60 * 6) {
          if (!s.remoteToken) s.remoteToken = makeToken();
          connect(s);
        }
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game]);

  const joinUrl = st ? `${siteUrl()}/j/${st.pin}` : "";
  useEffect(() => {
    if (joinUrl) QRCode.toDataURL(joinUrl, { margin: 1, width: 360, color: { dark: "#1F1B16", light: "#FFFBF3" } }).then(setQr);
  }, [joinUrl]);

  // ------------------------------------------------------------------ messaging
  const onMsg = useCallback((m: ToHost) => {
    const g = gameRef.current;
    setSt((s) => {
      if (!s || !g) return s;
      if (m.type === "hello") return { ...s }; // new object -> immediate state broadcast
      if (m.type === "remote_hello") {
        if (s.remoteToken && m.token === s.remoteToken) return { ...s };
        return s;
      }
      if (m.type === "remote") {
        if (s.remoteToken && m.token === s.remoteToken) {
          setTimeout(() => remoteRef.current(m.action, m.arg), 0);
        }
        return s;
      }
      if (m.type === "join") {
        const name = String(m.name || "Player").slice(0, 24);
        const prev = s.players[m.pid];
        const avatar = String(m.avatar || prev?.avatar || "santa");
        let team: number | null = null;
        if (s.teamsMode) {
          const wanted = m.team ?? prev?.team;
          if (wanted != null) {
            team = Math.min(Math.max(0, Number(wanted)), s.teams.length - 1);
          } else {
            // no team picked (e.g. host switched into a team game) → balance into the smallest team
            const sizes = s.teams.map((_, i) => Object.values(s.players).filter((p) => p.team === i).length);
            team = sizes.indexOf(Math.min(...sizes));
          }
        }
        if (!prev) sfx.join();
        return { ...s, players: { ...s.players, [m.pid]: { id: m.pid, name, avatar, team, score: prev?.score ?? 0 } } };
      }
      if (!s.players[m.pid] || m.qKey !== s.qKey) return s;
      if (m.type === "answer" && s.phase === "q" && g.format === "mc") {
        if (s.answers[m.pid]) return s;
        return { ...s, answers: { ...s.answers, [m.pid]: { c: Number(m.choice), ms: Date.now() - s.startedAt } } };
      }
      if (m.type === "buzz" && s.buzzOpen && !s.order.includes(m.pid) && !s.locked.includes(m.pid)) {
        if (s.order.length === 0) sfx.buzz();
        return { ...s, order: [...s.order, m.pid] };
      }
      if (m.type === "bingo" && g.format === "bingo" && s.phase === "q") {
        const winners = s.bingoWinners || [];
        if (winners.includes(m.pid)) return s;
        sfx.fanfare();
        const players = { ...s.players };
        if (players[m.pid]) players[m.pid] = { ...players[m.pid], score: players[m.pid].score + 500 };
        return { ...s, bingoWinners: [...winners, m.pid], players };
      }
      if (m.type === "vote" && ((g.format === "mostlikely" && s.phase === "q") || (g.format === "impostor" && s.phase === "vote"))) {
        const votes = s.votes || {};
        if (votes[m.pid]) return s;
        return { ...s, votes: { ...votes, [m.pid]: String(m.target) } };
      }
      if (m.type === "guess" && g.format === "price" && s.phase === "q") {
        const guesses = s.guesses || {};
        if (guesses[m.pid] != null) return s;
        const val = Number(m.value);
        if (!Number.isFinite(val) || val <= 0) return s;
        return { ...s, guesses: { ...guesses, [m.pid]: val } };
      }
      return s;
    });
  }, []);

  function connect(s: HostState) {
    room.current?.close();
    room.current = openRoom(s.pin, (m) => onMsg(m as unknown as ToHost));
    setSt(s);
  }

  async function openLobby() {
    try {
      const { pin } = await api<{ pin: string }>("/api/rooms", { method: "POST", body: JSON.stringify({ gameId: id }) });
      sfx.unlock();
      connect(fresh(pin, game!));
    } catch (e) { setErr((e as Error).message); }
  }

  // broadcast public state (coalesced) + persist
  const pub = useMemo<PublicState | null>(() => (st && game ? toPublic(st, game, lang) : null), [st, game, lang]);
  useEffect(() => {
    if (!pub || !st) return;
    const t = setTimeout(() => {
      room.current?.send({ type: "state", state: { ...pub, mc: pub.mc ? { ...pub.mc, remainingMs: remaining(st, game!) } : undefined } });
      if (st.remoteToken && game) {
        room.current?.send({ type: "host_sheet", token: st.remoteToken, sheet: buildHostSheet(st, game) });
      }
      try { localStorage.setItem(`gn_live_${id}`, JSON.stringify({ ...st, savedAt: Date.now() })); } catch {}
    }, 60);
    return () => clearTimeout(t);
  }, [pub, st, game, id]);
  // heartbeat so late joiners and reconnecting phones catch up (20s keeps CF WS traffic 70% lighter; new joiners also send instant "hello")
  useEffect(() => {
    const iv = setInterval(() => {
      const s = stRef.current, g = gameRef.current;
      if (s && g) room.current?.send({ type: "state", state: { ...toPublic(s, g, langRef.current), mc: s.phase === "q" && g.format === "mc" ? { ...toPublic(s, g, langRef.current).mc!, remainingMs: remaining(s, g) } : toPublic(s, g, langRef.current).mc } });
    }, 20000);
    return () => clearInterval(iv);
  }, []);
  useEffect(() => () => {
    stopMusic();
    if (autoRef.current) clearTimeout(autoRef.current);
    room.current?.close();
  }, []);

  // mc timer
  useEffect(() => {
    if (!st || !game || game.format !== "mc" || st.phase !== "q") return;
    const iv = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(iv);
  }, [st?.phase, game]);
  useEffect(() => {
    if (!st || !game || game.format !== "mc" || st.phase !== "q") return;
    const n = Object.keys(st.players).length;
    if (remaining(st, game) <= 0 || (n > 0 && Object.keys(st.answers).length >= n)) mcReveal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now, st?.answers]);

  // ------------------------------------------------------------------ actions
  const patch = (p: Partial<HostState> | ((s: HostState) => Partial<HostState>)) =>
    setSt((s) => (s ? { ...s, ...(typeof p === "function" ? p(s) : p) } : s));

  function award(pid: string | null, pts: number, teamIdx?: number) {
    patch((s) => {
      const players = { ...s.players };
      const teams = s.teams.map((t) => ({ ...t }));
      if (pid && players[pid]) {
        players[pid] = { ...players[pid], score: players[pid].score + pts };
        if (s.teamsMode && players[pid].team != null) teams[players[pid].team!].score += pts;
      } else if (teamIdx != null && teams[teamIdx]) teams[teamIdx].score += pts;
      return { players, teams };
    });
  }
  const adjust = (kind: "team" | "player", key: number | string, pts: number) =>
    kind === "team" ? award(null, pts, key as number) : award(key as string, pts);

  const qk = (s: string) => `${s}-${Math.random().toString(36).slice(2, 7)}`;

  // mc
  function mcStart(i: number) {
    const d = game!.data as McData;
    if (i >= d.questions.length) return patch({ phase: "end" });
    sfx.reveal();
    patch({ phase: "q", i, qKey: qk(`mc${i}`), startedAt: Date.now(), answers: {}, gained: {} });
  }
  function mcReveal() {
    const d = game!.data as McData;
    setSt((s) => {
      if (!s || s.phase !== "q") return s;
      const q = d.questions[s.i];
      const gained: Record<string, number> = {};
      const players = { ...s.players };
      for (const [pid, a] of Object.entries(s.answers)) {
        const pts = mcPoints(a.c === q.correct, a.ms, q.time);
        gained[pid] = pts;
        if (players[pid]) players[pid] = { ...players[pid], score: players[pid].score + pts };
      }
      sfx.correct();
      return { ...s, phase: "reveal", gained, players };
    });
  }

  // buzz helpers
  const openBuzz = (key: string) => ({ qKey: qk(key), buzzOpen: true, order: [], locked: [], showAnswer: false, autoNext: false });

  // Auto-advance after a question is resolved (cancelled if the host moves on manually)
  function cancelAuto() {
    if (autoRef.current) clearTimeout(autoRef.current);
    autoRef.current = null;
    patch({ autoNext: false });
  }
  function scheduleAdvance(ms: number) {
    const s = stRef.current, g = gameRef.current;
    if (!s || !g || !(g.format === "board" || g.format === "buzzer" || g.format === "wheel")) return;
    if (autoRef.current) clearTimeout(autoRef.current);
    const key = s.qKey;
    patch({ autoNext: true });
    autoRef.current = setTimeout(() => {
      autoRef.current = null;
      const cur = stRef.current, fmt = gameRef.current?.format;
      if (!cur || cur.qKey !== key || !cur.autoNext) return;
      if (fmt === "board") boardBack();
      else if (fmt === "buzzer") buzzGo(cur.i + 1);
      else if (fmt === "wheel") wheelStart(cur.i + 1);
    }, ms);
  }

  function markRight(pts: number) {
    const s = stRef.current!;
    const pid = s.order[0];
    if (!pid) return;
    sfx.correct();
    award(pid, pts);
    patch({ buzzOpen: false, showAnswer: true });
    scheduleAdvance(3500);
  }
  function markWrong() {
    const s = stRef.current!;
    const pid = s.order[0];
    if (!pid) return;
    sfx.wrong();
    const lockTeam = s.teamsMode && s.players[pid]?.team != null
      ? Object.values(s.players).filter((p) => p.team === s.players[pid].team).map((p) => p.id) : [pid];
    const locked = Array.from(new Set([...s.locked, ...lockTeam]));
    const order = s.order.filter((p) => !lockTeam.includes(p));
    const allPids = Object.keys(s.players);
    const everyoneOut = allPids.length > 0 && allPids.every((p) => locked.includes(p));
    if (everyoneOut && gameRef.current?.format !== "wheel") {
      // Nobody left to answer → reveal the answer and move on automatically
      patch({ order, locked, buzzOpen: false, showAnswer: true });
      scheduleAdvance(4000);
    } else {
      patch({ order, locked });
    }
  }

  // board
  function boardPick(c: number, q: number) { sfx.reveal(); patch({ phase: "q", cur: { c, q }, ...openBuzz(`b${c}-${q}`) }); }
  function boardBack() { patch((s) => ({ phase: "board", used: s.cur ? [...s.used, `${s.cur.c}-${s.cur.q}`] : s.used, cur: null, buzzOpen: false, autoNext: false, qKey: qk("board") })); }

  // buzzer
  function buzzGo(i: number) {
    const d = game!.data as BuzzerData;
    if (i >= d.questions.length) return patch({ phase: "end", buzzOpen: false });
    sfx.reveal();
    patch({ phase: "q", i, ...openBuzz(`z${i}`) });
  }

  // top
  function topGo(i: number) {
    const d = game!.data as TopData;
    if (i >= d.rounds.length) return patch({ phase: "end", buzzOpen: false });
    sfx.reveal();
    patch({ phase: "q", i, revealed: [], strikes: 0, bank: 0, ...openBuzz(`t${i}`) });
  }
  function topReveal(k: number) {
    const d = game!.data as TopData;
    const s = stRef.current!;
    if (s.revealed.includes(k)) return;
    sfx.reveal();
    patch({ revealed: [...s.revealed, k], bank: s.bank + (d.rounds[s.i].answers[k]?.points || 0) });
  }
  function topStrike() { sfx.wrong(); patch((s) => ({ strikes: Math.min(3, s.strikes + 1), strikeAnim: Date.now() })); }
  function topBank(team: number) { sfx.correct(); const b = stRef.current!.bank; award(null, b, team); patch({ bank: 0 }); }

  // bingo
  function bingoStart(round = 1) {
    sfx.reveal();
    patch({ phase: "q", qKey: qk(`bingo${round}`), bingoDrawn: [], bingoWinners: [], bingoRound: round, buzzOpen: false });
  }
  function bingoDraw() {
    const d = game!.data as BingoData;
    const s = stRef.current!;
    const drawn = s.bingoDrawn || [];
    const pool = d.items.map((_, idx) => idx).filter((idx) => !drawn.includes(idx));
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    sfx.reveal();
    patch({ bingoDrawn: [...drawn, pick] });
  }

  // most likely to
  function mlStart(i: number) {
    const d = game!.data as MostLikelyData;
    if (i >= d.prompts.length) return patch({ phase: "end" });
    sfx.reveal();
    patch({ phase: "q", i, qKey: qk(`ml${i}`), votes: {} });
  }
  function mlReveal() {
    const s = stRef.current!;
    const votes = s.votes || {};
    const tally: Record<string, number> = {};
    for (const target of Object.values(votes)) tally[target] = (tally[target] || 0) + 1;
    const topCount = Math.max(0, ...Object.values(tally));
    const winners = Object.entries(tally).filter(([, c]) => c === topCount && c > 0).map(([pid]) => pid);
    sfx.correct();
    patch((cur) => {
      const players = { ...cur.players };
      for (const pid of winners) {
        if (players[pid]) players[pid] = { ...players[pid], score: players[pid].score + 100 };
      }
      return { phase: "reveal", players };
    });
  }

  // secret grinch (impostor)
  function impStart(i: number) {
    const d = game!.data as ImpostorData;
    if (i >= d.words.length) return patch({ phase: "end" });
    const s = stRef.current!;
    const pids = Object.keys(s.players);
    const grinchId = pids.length ? pids[Math.floor(Math.random() * pids.length)] : "";
    sfx.reveal();
    patch({ phase: "q", i, qKey: qk(`imp${i}`), votes: {}, grinchId });
  }
  function impOpenVote() {
    sfx.tick();
    patch({ phase: "vote", qKey: qk(`impv${stRef.current!.i}`), votes: {} });
  }
  function impReveal() {
    const s = stRef.current!;
    const votes = s.votes || {};
    const tally: Record<string, number> = {};
    for (const target of Object.values(votes)) tally[target] = (tally[target] || 0) + 1;
    const ranked = Object.entries(tally).sort((a, b) => b[1] - a[1]);
    const caught = Boolean(ranked[0] && ranked[0][0] === s.grinchId);
    sfx.fanfare();
    patch((cur) => {
      const players = { ...cur.players };
      if (caught) {
        for (const [voter, target] of Object.entries(votes)) {
          if (target === cur.grinchId && players[voter]) {
            players[voter] = { ...players[voter], score: players[voter].score + 200 };
          }
        }
      } else if (cur.grinchId && players[cur.grinchId]) {
        players[cur.grinchId] = { ...players[cur.grinchId], score: players[cur.grinchId].score + 300 };
      }
      return { phase: "reveal", players };
    });
  }

  // holiday wheel
  function wheelStart(i: number) {
    const d = game!.data as WheelData;
    if (i >= d.puzzles.length) return patch({ phase: "end", buzzOpen: false });
    sfx.reveal();
    patch({ phase: "q", i, wheelGuessed: [], wheelSpin: null, wheelSolved: false, ...openBuzz(`w${i}`) });
  }
  function wheelSpinResult(val: number | "COAL" | "FREEZE") {
    if (val === "COAL" || val === "FREEZE") sfx.wrong();
    else sfx.tick();
    patch({ wheelSpin: val });
  }
  function wheelGuessLetter(letter: string, activeTeam: number) {
    const d = game!.data as WheelData;
    const s = stRef.current!;
    const phrase = (d.puzzles[s.i]?.phrase || "").toUpperCase();
    const guessed = s.wheelGuessed || [];
    if (guessed.includes(letter)) return;
    const count = phrase.split("").filter((ch) => ch === letter).length;
    if (count > 0) {
      sfx.correct();
      const spinPts = typeof s.wheelSpin === "number" ? s.wheelSpin : 100;
      if (s.teamsMode) award(null, spinPts * count, activeTeam);
    } else {
      sfx.wrong();
    }
    const nextGuessed = [...guessed, letter];
    const allOpen = phrase.split("").every((ch) => !/[A-Z]/.test(ch) || nextGuessed.includes(ch));
    patch({ wheelGuessed: nextGuessed, wheelSolved: allOpen });
  }
  function wheelAwardSolve(pts: number) {
    const s = stRef.current!;
    const pid = s.order[0];
    if (pid) award(pid, pts);
    sfx.fanfare();
    patch({ wheelSolved: true, buzzOpen: false });
    scheduleAdvance(4000);
  }

  // price is right
  function priceStart(i: number) {
    const d = game!.data as PriceData;
    if (i >= d.items.length) return patch({ phase: "end" });
    sfx.reveal();
    patch({ phase: "q", i, qKey: qk(`pr${i}`), guesses: {} });
  }
  function priceReveal() {
    const d = game!.data as PriceData;
    const s = stRef.current!;
    const actual = d.items[s.i]?.price ?? 0;
    const entries = Object.entries(s.guesses || {}).map(([pid, val]) => ({
      pid,
      val,
      over: val > actual,
      diff: Math.abs(actual - val),
    }));
    entries.sort((a, b) => (a.over !== b.over ? (a.over ? 1 : -1) : a.diff - b.diff));
    const winner = entries[0]?.pid;
    sfx.correct();
    patch((cur) => {
      const players = { ...cur.players };
      if (winner && players[winner]) players[winner] = { ...players[winner], score: players[winner].score + 300 };
      return { phase: "reveal", players };
    });
  }

  function startGame() {
    const f = game!.format;
    if (f === "mc") mcStart(0);
    else if (f === "board") patch({ phase: "board", qKey: qk("board") });
    else if (f === "buzzer") buzzGo(0);
    else if (f === "bingo") bingoStart(1);
    else if (f === "mostlikely") mlStart(0);
    else if (f === "impostor") impStart(0);
    else if (f === "wheel") wheelStart(0);
    else if (f === "price") priceStart(0);
    else topGo(0);
  }
  function endGame() { sfx.fanfare(); patch({ phase: "end", buzzOpen: false }); }
  function resetAll() {
    if (!confirm("End this live game and start over with a new PIN?")) return;
    try { localStorage.removeItem(`gn_live_${id}`); } catch {}
    stopMusic();
    setMusicOn(false);
    room.current?.close(); room.current = null; setSt(null);
  }
  function switchGameInRoom(nextGame: Game, keepScores: boolean) {
    setModal(null);
    const cur = stRef.current;
    if (!cur) return;
    const nextTeamsMode = nextGame.format === "top" ? true : nextGame.teams;
    const baseTeams = cur.teams.length >= 2
      ? cur.teams.map((t) => ({ ...t, score: keepScores ? t.score : 0 }))
      : TEAM_NAMES.slice(0, 2).map((name) => ({ name, score: 0 }));
    const nextPlayers: Record<string, PPlayer> = {};
    const entries = Object.entries(cur.players);
    entries.forEach(([pid, p], idx) => {
      const assignedTeam = nextTeamsMode
        ? (p.team != null && p.team < baseTeams.length ? p.team : idx % baseTeams.length)
        : null;
      nextPlayers[pid] = {
        ...p,
        team: assignedTeam,
        score: keepScores ? p.score : 0,
      };
    });
    gameRef.current = nextGame;
    setGame(nextGame);
    sfx.reveal();
    setSt({
      ...fresh(cur.pin, nextGame),
      remoteToken: cur.remoteToken || makeToken(),
      phase: "lobby",
      qKey: qk("switch"),
      teamsMode: nextTeamsMode,
      teams: baseTeams,
      players: nextPlayers,
    });
  }

  remoteRef.current = (action: RemoteAction, arg?: number) => {
    const s = stRef.current;
    const g = gameRef.current;
    if (!s || !g) return;
    if (action === "start") {
      if (s.phase === "lobby") startGame();
      return;
    }
    if (action === "end") { endGame(); return; }
    if (action === "draw") { if (g.format === "bingo") bingoDraw(); return; }
    if (action === "strike") { if (g.format === "top") topStrike(); return; }
    if (action === "topReveal") {
      if (g.format === "top" && typeof arg === "number") topReveal(arg);
      return;
    }
    if (action === "openVote") { if (g.format === "impostor" && s.phase === "q") impOpenVote(); return; }
    if (action === "reopenBuzz") { patch({ buzzOpen: true, order: [], locked: [] }); return; }
    if (action === "right") { markRight(stepFor(s, g)); return; }
    if (action === "wrong") { markWrong(); return; }
    if (action === "reveal") {
      if (g.format === "mc") mcReveal();
      else if (g.format === "mostlikely") mlReveal();
      else if (g.format === "impostor") impReveal();
      else if (g.format === "price") priceReveal();
      else if (g.format === "wheel") { sfx.reveal(); patch({ wheelSolved: true, buzzOpen: false }); }
      else if (g.format === "top") {
        const answers = (g.data as TopData).rounds[s.i]?.answers || [];
        patch({ revealed: answers.map((_, k) => k) });
      } else {
        patch({ showAnswer: true, buzzOpen: false });
      }
      return;
    }
    if (action === "next") {
      if (g.format === "mc") {
        if (s.phase === "reveal") patch({ phase: "scores" });
        else mcStart(s.i + 1);
      } else if (g.format === "mostlikely") mlStart(s.i + 1);
      else if (g.format === "impostor") impStart(s.i + 1);
      else if (g.format === "price") priceStart(s.i + 1);
      else if (g.format === "wheel") wheelStart(s.i + 1);
      else if (g.format === "top") topGo(s.i + 1);
      else if (g.format === "buzzer") buzzGo(s.i + 1);
      else if (g.format === "board") boardBack();
      else if (g.format === "bingo") bingoStart((s.bingoRound || 1) + 1);
    }
  };
  useEffect(() => { if (st?.phase === "end") sfx.fanfare(); }, [st?.phase]);

  // ------------------------------------------------------------------ render
  if (err) return <Stage><p className="p-10 text-center">{err} · <Link href="/dashboard" className="underline">My games</Link></p></Stage>;
  if (!game) return <Stage><p className="p-10 text-center">Loading…</p></Stage>;

  if (!st) {
    return (
      <Stage theme={game.theme} className="grid place-items-center p-6">
        <div className="text-center max-w-xl">
          <Logo size="md" />
          <h1 className="font-display text-5xl mt-8">{game.title}</h1>
          <p className="mt-4 text-cream-200/80">{tr.hostIntro}</p>
          <button className="btn btn-gold text-xl px-8 py-4 mt-8" onClick={openLobby}>{tr.openLobby}</button>
          <p className="mt-6"><Link href={`/edit/${id}`} className="underline text-cream-200/80">{tr.editFirst}</Link></p>
        </div>
      </Stage>
    );
  }

  const players = Object.values(st.players);
  const inGame = st.phase !== "lobby" && st.phase !== "end";
  const toolbar = (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 sm:px-6 pt-3 pb-2 border-b border-white/10">
      <div className="text-sm text-cream-200/80 min-w-0">
        {inGame && (
          <>Join at <b className="text-gold-400">{siteUrl().replace(/^https?:\/\//, "")}/join</b> · PIN <b className="text-gold-400 font-block tracking-widest">{st.pin}</b></>
        )}
      </div>
    <div className="flex flex-wrap justify-end items-center gap-2 text-sm">
      <LangSwitch compact />
      <button
        className={`btn !px-3 !py-1.5 ${musicOn ? "btn-gold" : "btn-ghost"}`}
        title="Toggle cozy holiday background music"
        onClick={() => {
          if (musicOn) {
            stopMusic();
            setMusicOn(false);
          } else {
            if (muted) {
              setMute(false);
              setMuted(false);
            }
            sfx.unlock();
            startMusic();
            setMusicOn(true);
          }
        }}
      >
        {musicOn ? tr.musicOn : tr.music}
      </button>
      <button
        className="btn btn-ghost !px-3 !py-1.5"
        title={tr.hostWithPhone}
        onClick={() => setModal((m) => (m === "remote" ? null : "remote"))}
      >
        {tr.hostWithPhone}
      </button>
      <button
        className="btn btn-ghost !px-3 !py-1.5"
        title={tr.switchGame}
        onClick={() => setModal((m) => (m === "switch" ? null : "switch"))}
      >
        {tr.switchGame}
      </button>
      <button
        className="btn btn-ghost !px-3 !py-1.5"
        title="Mute / Unmute SFX"
        onClick={() => {
          const next = !muted;
          setMute(next);
          setMuted(next);
          if (next) setMusicOn(false);
        }}
      >
        {muted ? "🔇" : "🔊"}
      </button>
      {st.phase !== "lobby" && st.phase !== "end" && <button className="btn btn-ghost !px-3 !py-1.5" onClick={endGame}>{tr.finish}</button>}
      <button className="btn btn-ghost !px-3 !py-1.5" onClick={resetAll}>{tr.newPin}</button>
      <button className="btn btn-ghost !px-3 !py-1.5" onClick={() => document.documentElement.requestFullscreen?.()}>⛶</button>
    </div>
    </div>
  );

  return (
    <Stage theme={game.theme} className="flex flex-col">
      {toolbar}
      {modal === "remote" && st.remoteToken && (
        <RemoteModal
          url={`${siteUrl()}/remote/${st.pin}?t=${st.remoteToken}`}
          onClose={() => setModal(null)}
        />
      )}
      {modal === "switch" && (
        <SwitchGameModal
          currentId={game.id}
          onPickGame={switchGameInRoom}
          onClose={() => setModal(null)}
        />
      )}
      {st.autoNext && inGame && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-3 rounded-full bg-black/80 border border-white/20 pl-5 pr-2 py-2 text-sm text-white shadow-xl">
          <span>⏩ {game.format === "board" ? "Back to the board in a moment…" : "Next round in a moment…"}</span>
          <button className="rounded-full bg-white/15 hover:bg-white/25 px-3 py-1 text-xs font-bold" onClick={cancelAuto}>Stay here</button>
        </div>
      )}
      {st.phase === "lobby" && (
        <Lobby st={st} game={game} qr={qr} joinUrl={joinUrl} players={players}
          onTeams={(teams) => patch({ teams })} onStart={startGame} />
      )}
      {st.phase === "end" && <Podium st={st} game={game} onAgain={resetAll} onSwitchGame={() => setModal("switch")} />}
      {st.phase !== "lobby" && st.phase !== "end" && (
        <div className="flex-1 grid lg:grid-cols-[1fr_18rem] gap-4 p-4 pt-4">
          <div className="min-w-0">
            {game.format === "mc" && <McStage st={st} data={game.data as McData} players={players} onReveal={mcReveal} onNext={() => st.phase === "reveal" ? patch({ phase: "scores" }) : mcStart(st.i + 1)} />}
            {game.format === "board" && <BoardStage st={st} data={game.data as BoardData} onPick={boardPick} onBack={boardBack} onRight={markRight} onWrong={markWrong}
              onReveal={() => patch({ showAnswer: true, buzzOpen: false })} onFinal={() => patch({ phase: "final", qKey: qk("final"), showAnswer: false, buzzOpen: false })}
              onReopen={() => patch({ buzzOpen: true, order: [], locked: [] })} />}
            {game.format === "buzzer" && <BuzzStage st={st} data={game.data as BuzzerData} onRight={markRight} onWrong={markWrong}
              onReveal={() => patch({ showAnswer: true, buzzOpen: false })} onNext={() => buzzGo(st.i + 1)} onReopen={() => patch({ buzzOpen: true, order: [], locked: [] })} />}
            {game.format === "top" && <TopStage st={st} data={game.data as TopData} onReveal={topReveal} onStrike={topStrike} onBank={topBank}
              onNext={() => topGo(st.i + 1)} onReopen={() => patch({ buzzOpen: true, order: [], locked: [] })} onRevealAll={() => patch((s) => ({ revealed: (game.data as TopData).rounds[s.i].answers.map((_, k) => k) }))} />}
            {game.format === "bingo" && <BingoStage st={st} data={game.data as BingoData} players={players} onDraw={bingoDraw} onNewRound={() => bingoStart((st.bingoRound || 1) + 1)} />}
            {game.format === "mostlikely" && <MostLikelyStage st={st} data={game.data as MostLikelyData} players={players} onReveal={mlReveal} onNext={() => mlStart(st.i + 1)} />}
            {game.format === "impostor" && <ImpostorStage st={st} data={game.data as ImpostorData} players={players} onOpenVote={impOpenVote} onReveal={impReveal} onNext={() => impStart(st.i + 1)} />}
            {game.format === "wheel" && <WheelStage st={st} data={game.data as WheelData} onSpin={wheelSpinResult} onGuessLetter={wheelGuessLetter} onSolve={() => { sfx.reveal(); patch({ wheelSolved: true, buzzOpen: false }); }} onNext={() => wheelStart(st.i + 1)} onAwardSolve={wheelAwardSolve} />}
            {game.format === "price" && <PriceStage st={st} data={game.data as PriceData} players={players} onReveal={priceReveal} onNext={() => priceStart(st.i + 1)} />}
          </div>
          <Scoreboard st={st} players={players} onAdjust={adjust} step={stepFor(st, game)} />
        </div>
      )}
    </Stage>
  );
}

function stepFor(st: HostState, game: Game) {
  if (game.format === "board" && st.cur) return (game.data as BoardData).categories[st.cur.c]?.questions[st.cur.q]?.value || 100;
  if (game.format === "buzzer") return (game.data as BuzzerData).questions[st.i]?.points || 100;
  return 100;
}

function remaining(st: HostState, game: Game) {
  if (game.format !== "mc" || st.phase !== "q") return 0;
  const q = (game.data as McData).questions[st.i];
  return Math.max(0, st.startedAt + (q?.time || 20) * 1000 - Date.now());
}

function buildHostSheet(st: HostState, game: Game): HostAnswerSheet {
  const sheet: HostAnswerSheet = { qKey: st.qKey };
  if (st.phase === "lobby" || st.phase === "end") return sheet;
  if (game.format === "top") {
    const r = (game.data as TopData).rounds[st.i];
    if (r) {
      sheet.question = r.q;
      sheet.topAnswers = r.answers.map((a, idx) => ({
        text: a.text,
        points: a.points,
        revealed: st.revealed.includes(idx),
      }));
    }
  } else if (game.format === "wheel") {
    const p = (game.data as WheelData).puzzles[st.i];
    if (p) {
      sheet.wheelCategory = p.category;
      sheet.wheelPhrase = p.phrase;
    }
  } else if (game.format === "board") {
    const d = game.data as BoardData;
    if (st.phase === "final" && d.final) {
      sheet.question = d.final.q;
      sheet.answer = d.final.a;
    } else if (st.cur) {
      const q = d.categories[st.cur.c]?.questions[st.cur.q];
      if (q) {
        sheet.question = q.q;
        sheet.answer = q.a;
      }
    }
  } else if (game.format === "buzzer") {
    const q = (game.data as BuzzerData).questions[st.i];
    if (q) {
      sheet.question = q.q;
      sheet.answer = q.a;
    }
  } else if (game.format === "mc") {
    const q = (game.data as McData).questions[st.i];
    if (q) {
      sheet.question = q.q;
      sheet.answer = q.options[q.correct];
    }
  } else if (game.format === "price") {
    const it = (game.data as PriceData).items[st.i];
    if (it) {
      sheet.question = it.name;
      sheet.priceActual = it.price;
    }
  } else if (game.format === "impostor") {
    const w = (game.data as ImpostorData).words[st.i];
    if (w) {
      sheet.impostorWord = w.word;
      sheet.impostorGrinch = st.grinchId ? st.players[st.grinchId]?.name || "" : "";
    }
  }
  return sheet;
}

function toPublic(st: HostState, game: Game, lang: Lang = "en"): PublicState {
  const base: PublicState = {
    v: 1, lang, title: game.title, format: game.format, theme: game.theme, teamsMode: st.teamsMode, teams: st.teams,
    players: Object.values(st.players), phase: st.phase, qKey: st.qKey, label: "",
  };
  if (game.format === "mc" && (st.phase === "q" || st.phase === "reveal" || st.phase === "scores")) {
    const d = game.data as McData, q = d.questions[st.i];
    base.label = `Question ${st.i + 1} of ${d.questions.length}`;
    base.mc = { options: q.options, time: q.time, remainingMs: 0, answered: Object.keys(st.answers),
      ...(st.phase !== "q" ? { correct: q.correct, gained: st.gained } : {}) };
  }
  if (game.format === "bingo" && st.phase !== "lobby" && st.phase !== "end") {
    const d = game.data as BingoData;
    base.label = `Bingo · Round ${st.bingoRound || 1}`;
    base.bingo = {
      items: d.items,
      drawn: st.bingoDrawn || [],
      winners: st.bingoWinners || [],
      round: st.bingoRound || 1,
    };
  } else if (game.format === "mostlikely" && (st.phase === "q" || st.phase === "reveal")) {
    const d = game.data as MostLikelyData;
    const votes = st.votes || {};
    const tally: Record<string, number> = {};
    for (const target of Object.values(votes)) tally[target] = (tally[target] || 0) + 1;
    const topCount = Math.max(0, ...Object.values(tally));
    const winners = Object.entries(tally).filter(([, c]) => c === topCount && c > 0).map(([pid]) => pid);
    base.label = `Prompt ${st.i + 1} of ${d.prompts.length}`;
    base.mostlikely = {
      prompt: d.prompts[st.i]?.text || "",
      voted: Object.keys(votes),
      ...(st.phase === "reveal" ? { tally, winners } : {}),
    };
  } else if (game.format === "impostor" && (st.phase === "q" || st.phase === "vote" || st.phase === "reveal")) {
    const d = game.data as ImpostorData;
    const w = d.words[st.i];
    const votes = st.votes || {};
    const tally: Record<string, number> = {};
    for (const target of Object.values(votes)) tally[target] = (tally[target] || 0) + 1;
    const ranked = Object.entries(tally).sort((a, b) => b[1] - a[1]);
    base.label = `Round ${st.i + 1} of ${d.words.length}`;
    base.impostor = {
      category: w?.category || "Christmas",
      grinchId: st.grinchId || "",
      secretWord: w?.word || "",
      voted: Object.keys(votes),
      ...(st.phase === "reveal" ? { tally, caught: Boolean(ranked[0] && ranked[0][0] === st.grinchId) } : {}),
    };
  } else if (game.format === "price" && (st.phase === "q" || st.phase === "reveal")) {
    const d = game.data as PriceData;
    const it = d.items[st.i];
    const guesses = st.guesses || {};
    const rows = Object.entries(guesses)
      .map(([pid, val]) => ({ pid, val, over: val > (it?.price ?? 0), diff: Math.abs((it?.price ?? 0) - val) }))
      .sort((a, b) => (a.over !== b.over ? (a.over ? 1 : -1) : a.diff - b.diff));
    base.label = `Item ${st.i + 1} of ${d.items.length}`;
    base.price = {
      itemName: it?.name || "",
      emoji: it?.emoji || "🎁",
      hint: it?.hint,
      guessed: Object.keys(guesses),
      ...(st.phase === "reveal" ? { actualPrice: it?.price, winnerId: rows[0]?.pid || null, guesses } : {}),
    };
  } else if (game.format === "wheel" && st.phase !== "lobby" && st.phase !== "end") {
    const d = game.data as WheelData;
    const p = d.puzzles[st.i];
    base.label = `Puzzle ${st.i + 1} of ${d.puzzles.length}`;
    base.buzz = { open: st.buzzOpen, order: st.order, locked: st.locked };
    base.wheel = {
      category: p?.category || "",
      phrase: p?.phrase || "",
      guessed: st.wheelGuessed || [],
      spinValue: st.wheelSpin ?? null,
      solved: !!st.wheelSolved,
    };
  } else if (game.format !== "mc") {
    base.buzz = { open: st.buzzOpen, order: st.order, locked: st.locked };
    if (game.format === "board" && st.cur) {
      const c = (game.data as BoardData).categories[st.cur.c];
      base.label = `${c.name} · ${c.questions[st.cur.q].value}`;
    }
    if (game.format === "buzzer") base.label = `Clue ${st.i + 1} of ${(game.data as BuzzerData).questions.length}`;
    if (game.format === "top") base.label = `Round ${st.i + 1} of ${(game.data as TopData).rounds.length}`;
  }
  return base;
}

function Lobby({ st, game, qr, joinUrl, players, onTeams, onStart }: {
  st: HostState; game: Game; qr: string; joinUrl: string; players: PPlayer[]; onTeams: (t: PTeam[]) => void; onStart: () => void;
}) {
  const [lang] = useLang();
  const tr = t(lang);
  const host = joinUrl.replace(/^https?:\/\//, "").replace(/\/j\/\d+$/, "");
  return (
    <div className="flex-1 grid lg:grid-cols-[auto_1fr] gap-8 p-8 items-start max-w-7xl mx-auto w-full">
      <div className="card p-6 text-center w-full lg:w-[25rem]">
        <p className="label">{tr.joinOnPhone}</p>
        <p className="font-serif text-2xl mt-1">{host}/join</p>
        <p className="label mt-4">{tr.gamePin}</p>
        <p className="font-block text-7xl tracking-widest text-cran-600" data-testid="pin">{st.pin}</p>
        {qr && <img src={qr} alt="QR code to join" className="mx-auto mt-4 w-52 h-52 rounded-xl" />}
        <p className="text-sm text-ink/60 mt-2">{tr.orScanCode}</p>
      </div>
      <div>
        <h1 className="font-display text-5xl">{game.title}</h1>
        {st.teamsMode && (
          <div className="mt-5 flex flex-wrap gap-3 items-center">
            {st.teams.map((t, i) => (
              <input key={i} className="input !w-48 font-semibold" value={t.name} aria-label={`Team ${i + 1} name`}
                onChange={(e) => onTeams(st.teams.map((x, k) => (k === i ? { ...x, name: e.target.value } : x)))} />
            ))}
            {st.teams.length < 4 && <button className="btn btn-ghost" onClick={() => onTeams([...st.teams, { name: TEAM_NAMES[st.teams.length], score: 0 }])}>+ team</button>}
            {st.teams.length > 2 && <button className="btn btn-ghost" onClick={() => onTeams(st.teams.slice(0, -1))}>− team</button>}
          </div>
        )}
        <p className="mt-6 text-cream-200/80"><b className="text-gold-400 text-2xl font-block">{players.length}</b> {tr.playersJoined}</p>
        <div className="mt-4 flex flex-wrap gap-3 min-h-20">
          {players.map((p) => (
            <span key={p.id} className="pop inline-flex items-center gap-3 rounded-2xl bg-white/12 border border-white/20 pl-2 pr-5 py-2 font-semibold text-lg shadow-md backdrop-blur-sm">
              <AvatarBadge id={p.avatar} size="md" />
              <span>
                {p.name}
                {st.teamsMode && p.team != null ? <span className="text-gold-400"> · {st.teams[p.team]?.name}</span> : null}
              </span>
            </span>
          ))}
        </div>
        <button className="btn btn-gold text-xl px-10 py-4 mt-8" onClick={onStart} data-testid="start">{tr.startGame}</button>
        <p className="text-sm text-cream-200/60 mt-3">{game.format === "mc" ? "Players can still join after you start." : "No phones? You can also keep score by hand with the + / − buttons."}</p>
      </div>
    </div>
  );
}
