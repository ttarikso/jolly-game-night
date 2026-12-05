import { randomBytes, randomInt, randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { supa } from "./store";

/* Secret Santa data. Supabase (service role) in production, .data/santa.json locally.
   Tables: santa_exchanges, santa_participants, santa_questions (see supabase/santa.sql). */

export interface Wishlist {
  items: string[];
  likes: string;
  dislikes: string;
  sizes: string;
}
export interface Exchange {
  id: string;
  license_id: string | null;
  admin_token: string;
  title: string;
  event_date: string | null; // YYYY-MM-DD
  budget: string;
  note: string;
  exclusions: [string, string][]; // participant names, kept for edit & redraw
  demo: boolean;
  created_at: string;
  drawn_at: string;
}
export interface Participant {
  id: string;
  exchange_id: string;
  token: string;
  name: string;
  assigned_id: string;
  wishlist: Wishlist;
  opened_at: string | null;
  updated_at: string;
  position: number;
}
export interface Question {
  id: string;
  exchange_id: string;
  from_id: string;
  to_id: string;
  q: string;
  a: string | null;
  created_at: string;
  answered_at: string | null;
}

export interface ExchangeInput {
  title: string;
  event_date: string | null;
  budget: string;
  note: string;
  names: string[];
  exclusions: [string, string][];
}

export const LIMITS = { min: 3, max: 60, demoMax: 8 };
const EMPTY_WISH: Wishlist = { items: [], likes: "", dislikes: "", sizes: "" };

// ------------------------------------------------------------------ helpers
const ALPHA = "abcdefghjkmnpqrstuvwxyz23456789";
function token(n = 14) {
  return Array.from(randomBytes(n), (b) => ALPHA[b % ALPHA.length]).join("");
}
const clip = (s: unknown, n: number) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n);
const keyOf = (s: string) => s.trim().toLowerCase();

export function cleanWishlist(w: Partial<Wishlist> | undefined): Wishlist {
  return {
    items: (Array.isArray(w?.items) ? w!.items : []).map((x) => clip(x, 160)).filter(Boolean).slice(0, 8),
    likes: clip(w?.likes, 400),
    dislikes: clip(w?.dislikes, 400),
    sizes: clip(w?.sizes, 200),
  };
}

export function cleanInput(raw: Partial<ExchangeInput>, demo: boolean): { ok: true; input: ExchangeInput } | { ok: false; error: string } {
  const names: string[] = [];
  const seen = new Set<string>();
  for (const n of Array.isArray(raw.names) ? raw.names : []) {
    const name = clip(n, 40);
    if (!name) continue;
    if (seen.has(keyOf(name))) return { ok: false, error: `"${name}" is on the list twice. Add a last initial to tell them apart.` };
    seen.add(keyOf(name));
    names.push(name);
  }
  const max = demo ? LIMITS.demoMax : LIMITS.max;
  if (names.length < LIMITS.min) return { ok: false, error: `Add at least ${LIMITS.min} people to draw names.` };
  if (names.length > max) return { ok: false, error: demo ? `The demo is limited to ${max} people. Activate your order for up to ${LIMITS.max}.` : `Up to ${max} people per group.` };

  const exclusions: [string, string][] = [];
  for (const pair of Array.isArray(raw.exclusions) ? raw.exclusions : []) {
    if (!Array.isArray(pair) || pair.length !== 2) continue;
    const a = names.find((n) => keyOf(n) === keyOf(String(pair[0])));
    const b = names.find((n) => keyOf(n) === keyOf(String(pair[1])));
    if (a && b && a !== b && !exclusions.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) exclusions.push([a, b]);
  }
  const date = clip(raw.event_date, 10);
  return {
    ok: true,
    input: {
      title: clip(raw.title, 80) || "Secret Santa",
      event_date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null,
      budget: clip(raw.budget, 40),
      note: clip(raw.note, 500),
      names,
      exclusions: exclusions.slice(0, 120),
    },
  };
}

/** Random assignment: nobody draws themselves, excluded pairs never draw each other (both ways). */
export function draw(names: string[], exclusions: [string, string][]): number[] | null {
  const n = names.length;
  const banned = new Set<string>();
  for (const [a, b] of exclusions) {
    const i = names.indexOf(a), j = names.indexOf(b);
    banned.add(`${i}>${j}`);
    banned.add(`${j}>${i}`);
  }
  const ok = (g: number, r: number) => g !== r && !banned.has(`${g}>${r}`);
  const shuffle = (arr: number[]) => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  // Fast path: random permutations.
  for (let t = 0; t < 3000; t++) {
    const p = shuffle([...Array(n).keys()]);
    if (p.every((r, g) => ok(g, r))) return p;
  }
  // Fallback: randomized backtracking (handles tight exclusion sets, or proves none exists).
  const res: number[] = Array(n).fill(-1);
  const used = new Array(n).fill(false);
  let steps = 0;
  const order = shuffle([...Array(n).keys()]);
  const go = (k: number): boolean => {
    if (k === n) return true;
    if (++steps > 200000) return false;
    const g = order[k];
    for (const r of shuffle([...Array(n).keys()])) {
      if (used[r] || !ok(g, r)) continue;
      used[r] = true; res[g] = r;
      if (go(k + 1)) return true;
      used[r] = false; res[g] = -1;
    }
    return false;
  };
  return go(0) ? res : null;
}

// ------------------------------------------------------------------ local file DB
interface DB { exchanges: Exchange[]; participants: Participant[]; questions: Question[] }
const FILE = path.join(process.cwd(), ".data", "santa.json");
async function readDB(): Promise<DB> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return { exchanges: [], participants: [], questions: [] };
  }
}
async function writeDB(db: DB) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(db, null, 1));
}

function buildParticipants(exchange_id: string, names: string[], perm: number[]): Participant[] {
  const now = new Date().toISOString();
  const rows = names.map((name, i) => ({
    id: randomUUID(), exchange_id, token: token(), name, assigned_id: "", wishlist: { ...EMPTY_WISH },
    opened_at: null, updated_at: now, position: i,
  }));
  rows.forEach((p, i) => (p.assigned_id = rows[perm[i]].id));
  return rows;
}

// ------------------------------------------------------------------ exchanges
export async function createExchange(license_id: string | null, input: ExchangeInput, demo: boolean): Promise<Exchange> {
  const perm = draw(input.names, input.exclusions);
  if (!perm) throw new Error("These rules make a fair draw impossible. Remove a few “don't pair” rules and try again.");
  const now = new Date().toISOString();
  const ex: Exchange = {
    id: randomUUID(), license_id, admin_token: token(18), title: input.title, event_date: input.event_date,
    budget: input.budget, note: input.note, exclusions: input.exclusions, demo, created_at: now, drawn_at: now,
  };
  const parts = buildParticipants(ex.id, input.names, perm);
  const s = supa();
  if (s) {
    const e1 = await s.from("santa_exchanges").insert(ex);
    if (e1.error) throw new Error("Could not save your group. Please try again.");
    const e2 = await s.from("santa_participants").insert(parts);
    if (e2.error) {
      await s.from("santa_exchanges").delete().eq("id", ex.id);
      throw new Error("Could not save your group. Please try again.");
    }
  } else {
    const db = await readDB();
    db.exchanges.push(ex);
    db.participants.push(...parts);
    await writeDB(db);
  }
  return ex;
}

async function exchangeBy(field: "admin_token" | "id", value: string): Promise<Exchange | null> {
  if (!value) return null;
  const s = supa();
  if (s) {
    const { data } = await s.from("santa_exchanges").select("*").eq(field, value).maybeSingle();
    return (data as Exchange) || null;
  }
  return (await readDB()).exchanges.find((e) => e[field] === value) || null;
}

async function participantsOf(exchange_id: string): Promise<Participant[]> {
  const s = supa();
  if (s) {
    const { data } = await s.from("santa_participants").select("*").eq("exchange_id", exchange_id).order("position");
    return (data as Participant[]) || [];
  }
  return (await readDB()).participants.filter((p) => p.exchange_id === exchange_id).sort((a, b) => a.position - b.position);
}

export function isRevealed(ex: Exchange) {
  if (!ex.event_date) return false;
  return new Date(`${ex.event_date}T23:59:59Z`).getTime() < Date.now();
}

export async function listExchanges(license_id: string) {
  const s = supa();
  let rows: Exchange[];
  if (s) {
    const { data } = await s.from("santa_exchanges").select("*").eq("license_id", license_id).order("created_at", { ascending: false });
    rows = (data as Exchange[]) || [];
  } else {
    rows = (await readDB()).exchanges.filter((e) => e.license_id === license_id).reverse();
  }
  return Promise.all(
    rows.map(async (e) => {
      const ps = await participantsOf(e.id);
      return { admin_token: e.admin_token, title: e.title, event_date: e.event_date, people: ps.length, opened: ps.filter((p) => p.opened_at).length, created_at: e.created_at };
    })
  );
}

export async function organizerView(admin_token: string) {
  const ex = await exchangeBy("admin_token", admin_token);
  if (!ex) return null;
  const ps = await participantsOf(ex.id);
  const revealed = isRevealed(ex);
  const byId = new Map(ps.map((p) => [p.id, p]));
  return {
    exchange: { title: ex.title, event_date: ex.event_date, budget: ex.budget, note: ex.note, exclusions: ex.exclusions, demo: ex.demo, drawn_at: ex.drawn_at },
    revealed,
    people: ps.map((p) => ({
      name: p.name,
      token: p.token,
      opened: !!p.opened_at,
      wishlist: p.wishlist.items.length > 0 || !!p.wishlist.likes,
      // Pairs stay sealed until the exchange date has passed.
      gives_to: revealed ? byId.get(p.assigned_id)?.name || null : null,
    })),
  };
}

export async function redraw(admin_token: string, input: ExchangeInput) {
  const ex = await exchangeBy("admin_token", admin_token);
  if (!ex) return { ok: false as const, error: "Group not found." };
  const old = await participantsOf(ex.id);
  if (old.some((p) => p.opened_at)) {
    return { ok: false as const, error: "Someone has already opened their link, so names can't be redrawn. Start a new group instead." };
  }
  const perm = draw(input.names, input.exclusions);
  if (!perm) return { ok: false as const, error: "These rules make a fair draw impossible. Remove a few “don't pair” rules and try again." };
  // Keep each returning person's link so links already sent still work.
  const parts = buildParticipants(ex.id, input.names, perm);
  for (const p of parts) {
    const prev = old.find((o) => keyOf(o.name) === keyOf(p.name));
    if (prev) { p.id = prev.id; p.token = prev.token; p.wishlist = prev.wishlist; }
  }
  // Re-link assignments after id reuse.
  parts.forEach((p, i) => (p.assigned_id = parts[perm[i]].id));
  const patch = { title: input.title, event_date: input.event_date, budget: input.budget, note: input.note, exclusions: input.exclusions, drawn_at: new Date().toISOString() };
  const s = supa();
  if (s) {
    await s.from("santa_questions").delete().eq("exchange_id", ex.id);
    await s.from("santa_participants").delete().eq("exchange_id", ex.id);
    const { error } = await s.from("santa_participants").insert(parts);
    if (error) return { ok: false as const, error: "Could not save. Please try again." };
    await s.from("santa_exchanges").update(patch).eq("id", ex.id);
  } else {
    const db = await readDB();
    db.participants = db.participants.filter((p) => p.exchange_id !== ex.id).concat(parts);
    db.questions = db.questions.filter((q) => q.exchange_id !== ex.id);
    Object.assign(db.exchanges.find((e) => e.id === ex.id)!, patch);
    await writeDB(db);
  }
  return { ok: true as const };
}

/** Update details (title, date, budget, note) without touching the draw. */
export async function updateDetails(admin_token: string, d: Pick<ExchangeInput, "title" | "event_date" | "budget" | "note">) {
  const ex = await exchangeBy("admin_token", admin_token);
  if (!ex) return false;
  const s = supa();
  if (s) await s.from("santa_exchanges").update(d).eq("id", ex.id);
  else {
    const db = await readDB();
    Object.assign(db.exchanges.find((e) => e.id === ex.id)!, d);
    await writeDB(db);
  }
  return true;
}

// ------------------------------------------------------------------ participants
async function participantByToken(tok: string): Promise<Participant | null> {
  if (!tok) return null;
  const s = supa();
  if (s) {
    const { data } = await s.from("santa_participants").select("*").eq("token", tok).maybeSingle();
    return (data as Participant) || null;
  }
  return (await readDB()).participants.find((p) => p.token === tok) || null;
}

async function questionsOf(exchange_id: string): Promise<Question[]> {
  const s = supa();
  if (s) {
    const { data } = await s.from("santa_questions").select("*").eq("exchange_id", exchange_id).order("created_at");
    return (data as Question[]) || [];
  }
  return (await readDB()).questions.filter((q) => q.exchange_id === exchange_id);
}

export async function participantView(tok: string) {
  const me = await participantByToken(tok);
  if (!me) return null;
  const ex = (await exchangeBy("id", me.exchange_id))!;
  const ps = await participantsOf(ex.id);
  const recipient = ps.find((p) => p.id === me.assigned_id)!;
  const santa = ps.find((p) => p.assigned_id === me.id);
  const qs = await questionsOf(ex.id);
  const revealed = isRevealed(ex);
  return {
    exchange: { title: ex.title, event_date: ex.event_date, budget: ex.budget, note: ex.note, demo: ex.demo, size: ps.length },
    me: { name: me.name, wishlist: me.wishlist, opened: !!me.opened_at },
    recipient: { name: recipient.name, wishlist: recipient.wishlist },
    asked: qs.filter((q) => q.from_id === me.id && q.to_id === recipient.id).map((q) => ({ id: q.id, q: q.q, a: q.a })),
    inbox: qs.filter((q) => q.to_id === me.id && q.from_id === santa?.id).map((q) => ({ id: q.id, q: q.q, a: q.a })),
    revealed,
    my_santa: revealed ? santa?.name || null : null,
  };
}

async function patchParticipant(id: string, patch: Partial<Participant>) {
  const s = supa();
  if (s) {
    await s.from("santa_participants").update(patch).eq("id", id);
    return;
  }
  const db = await readDB();
  Object.assign(db.participants.find((p) => p.id === id)!, patch);
  await writeDB(db);
}

export async function markOpened(tok: string) {
  const me = await participantByToken(tok);
  if (me && !me.opened_at) await patchParticipant(me.id, { opened_at: new Date().toISOString() });
}

export async function saveWishlist(tok: string, w: Partial<Wishlist>) {
  const me = await participantByToken(tok);
  if (!me) return false;
  await patchParticipant(me.id, { wishlist: cleanWishlist(w), updated_at: new Date().toISOString() });
  return true;
}

export async function ask(tok: string, text: string) {
  const me = await participantByToken(tok);
  const q = clip(text, 300);
  if (!me || !q) return false;
  const existing = (await questionsOf(me.exchange_id)).filter((x) => x.from_id === me.id);
  if (existing.length >= 10) return false;
  const row: Question = { id: randomUUID(), exchange_id: me.exchange_id, from_id: me.id, to_id: me.assigned_id, q, a: null, created_at: new Date().toISOString(), answered_at: null };
  const s = supa();
  if (s) await s.from("santa_questions").insert(row);
  else {
    const db = await readDB();
    db.questions.push(row);
    await writeDB(db);
  }
  return true;
}

export async function answer(tok: string, qid: string, text: string) {
  const me = await participantByToken(tok);
  const a = clip(text, 300);
  if (!me || !a) return false;
  const q = (await questionsOf(me.exchange_id)).find((x) => x.id === qid && x.to_id === me.id);
  if (!q) return false;
  const patch = { a, answered_at: new Date().toISOString() };
  const s = supa();
  if (s) await s.from("santa_questions").update(patch).eq("id", q.id);
  else {
    const db = await readDB();
    Object.assign(db.questions.find((x) => x.id === q.id)!, patch);
    await writeDB(db);
  }
  return true;
}
