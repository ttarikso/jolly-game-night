export type Format =
  | "mc"
  | "board"
  | "top"
  | "buzzer"
  | "bingo"
  | "mostlikely"
  | "impostor"
  | "wheel"
  | "price";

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

export interface BingoItem { label: string; emoji: string }
export interface BingoData { items: BingoItem[] }

export interface MostLikelyPrompt { text: string; time?: number }
export interface MostLikelyData { prompts: MostLikelyPrompt[] }

export interface ImpostorWord { word: string; category: string }
export interface ImpostorData { words: ImpostorWord[] }

export interface WheelPuzzle { phrase: string; category: string }
export interface WheelData { puzzles: WheelPuzzle[] }

export interface PriceItem { name: string; emoji: string; price: number; hint?: string }
export interface PriceData { items: PriceItem[] }

export type GameData =
  | McData
  | BoardData
  | TopData
  | BuzzerData
  | BingoData
  | MostLikelyData
  | ImpostorData
  | WheelData
  | PriceData;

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
  bingo: { name: "Live Bingo", blurb: "Every phone gets a unique 5×5 holiday Bingo card.", phones: "Tap Tiles & Call Bingo" },
  mostlikely: { name: "Most Likely To", blurb: "Vote for players in the room on funny holiday prompts.", phones: "Vote for a Player" },
  impostor: { name: "Secret Grinch", blurb: "Everyone gets a secret word except 1 hidden Grinch!", phones: "Peek Role & Vote" },
  wheel: { name: "Holiday Wheel", blurb: "Spin the wheel, guess letters, and solve holiday phrases.", phones: "Solve Buzzer" },
  price: { name: "Price is Right", blurb: "Guess the price of holiday gifts — closest wins!", phones: "Enter Price ($)" },
};
