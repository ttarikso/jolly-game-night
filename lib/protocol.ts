import type { Format, BingoItem } from "./types";
import type { Lang } from "./i18n-data";

/* Messages between the host screen (authoritative) and player phones. */

export interface PPlayer { id: string; name: string; team: number | null; score: number; avatar?: string }
export interface PTeam { name: string; score: number }

export type Phase = "lobby" | "q" | "vote" | "reveal" | "scores" | "board" | "final" | "end";

export interface PublicState {
  v: number;
  lang?: Lang;
  title: string;
  format: Format;
  theme: string;
  teamsMode: boolean;
  teams: PTeam[];
  players: PPlayer[];
  phase: Phase;
  qKey: string; // changes for every new question / round, lets phones reset
  label: string;
  mc?: { options: string[]; remainingMs: number; time: number; answered: string[]; correct?: number; gained?: Record<string, number> };
  buzz?: { open: boolean; order: string[]; locked: string[] };
  bingo?: {
    items: BingoItem[];
    drawn: number[]; // indices into items
    winners: string[]; // pids who called bingo
    round: number;
  };
  mostlikely?: {
    prompt: string;
    voted: string[];
    tally?: Record<string, number>;
    winners?: string[];
  };
  impostor?: {
    category: string;
    grinchId: string;
    secretWord: string;
    voted: string[];
    tally?: Record<string, number>;
    caught?: boolean;
  };
  wheel?: {
    category: string;
    phrase: string;
    guessed: string[];
    spinValue: number | "COAL" | "FREEZE" | null;
    solved: boolean;
  };
  price?: {
    itemName: string;
    emoji: string;
    hint?: string;
    guessed: string[];
    actualPrice?: number;
    winnerId?: string | null;
    guesses?: Record<string, number>;
  };
}

export type RemoteAction =
  | "start"
  | "next"
  | "reveal"
  | "draw"
  | "strike"
  | "topReveal"
  | "openVote"
  | "reopenBuzz"
  | "right"
  | "wrong"
  | "end";

export interface HostAnswerSheet {
  qKey: string;
  question?: string;
  answer?: string;
  topAnswers?: { text: string; points: number; revealed: boolean }[];
  wheelPhrase?: string;
  wheelCategory?: string;
  priceActual?: number;
  impostorWord?: string;
  impostorGrinch?: string;
}

export type ToHost =
  | { type: "hello" }
  | { type: "remote_hello"; token: string }
  | { type: "join"; pid: string; name: string; team: number | null; avatar?: string }
  | { type: "answer"; pid: string; qKey: string; choice: number }
  | { type: "buzz"; pid: string; qKey: string }
  | { type: "bingo"; pid: string; qKey: string }
  | { type: "vote"; pid: string; qKey: string; target: string }
  | { type: "guess"; pid: string; qKey: string; value: number }
  | { type: "remote"; token: string; action: RemoteAction; arg?: number };

export type ToPlayer =
  | { type: "state"; state: PublicState }
  | { type: "host_sheet"; token: string; sheet: HostAnswerSheet }
  | { type: "kick"; pid: string };

export const TEAM_NAMES = ["Team Holly 🎄", "Team Rudolph 🦌", "Team Gingerbread 🍪", "Team Jingle 🔔"];
export const TEAM_COLORS = ["#B5283B", "#186A4B", "#D9384A", "#0E4D36"];

export function mcPoints(correct: boolean, ms: number, timeSec: number) {
  if (!correct) return 0;
  const frac = Math.min(1, Math.max(0, ms / (timeSec * 1000)));
  return Math.round(1000 * (1 - frac / 2));
}
