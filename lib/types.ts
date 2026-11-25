export type Format = "mc" | "board" | "top" | "buzzer";

export interface McQuestion { q: string; options: string[]; correct: number; time: number; note?: string }
export interface McData { questions: McQuestion[] }

export interface BoardQuestion { value: number; q: string; a: string }
export interface BoardCategory { name: string; questions: BoardQuestion[] }
export interface BoardData { categories: BoardCategory[]; final?: { q: string; a: string } | null }

export interface TopAnswer { text: string; points: number }
export interface TopRound { q: string; answers: TopAnswer[] }
export interface TopData { rounds: TopRound[] }

export interface BuzzerQuestion { q: string; a: string; hint?: string; big?: boolean; points?: number }
export interface BuzzerData { questions: BuzzerQuestion[] }

export type GameData = McData | BoardData | TopData | BuzzerData;

export interface Game {
  id: string;
  license_id: string;
  title: string;
  format: Format;
  theme: string;
  teams: boolean;
  data: GameData;
  updated_at: string;
}

export interface License {
  id: string;
  order_id: string;
  email: string | null;
  key: string | null;
  status: "available" | "claimed" | "revoked";
  created_at: string;
  claimed_at: string | null;
}

export interface EtsyAuth {
  id: number;
  access_token: string;
  refresh_token: string;
  expires_at: string;
  updated_at: string;
}

export type EtsyVerdict =
  | { ok: true; quantity: number; status: string }
  | { ok: false; reason: "not_found" | "other_listing" | "refunded" | "unpaid" | "unavailable" };

export const FORMAT_INFO: Record<Format, { name: string; blurb: string; phones: string }> = {
  mc: { name: "Trivia Quiz", blurb: "Timed multiple-choice questions. Fast answers score more.", phones: "Tap A, B, C or D" },
  board: { name: "Jeopardy", blurb: "5×5 category board from 100 to 500 pts + Final Wager.", phones: "Tap Buzzer" },
  top: { name: "Family Feud", blurb: "Guess the most popular survey answers before 3 strikes.", phones: "Tap Buzzer" },
  buzzer: { name: "Speed Buzzer", blurb: "Show a clue or emoji — first to buzz answers out loud.", phones: "Tap Buzzer" },
};
