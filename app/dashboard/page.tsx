"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header, Stage } from "@/components/ui";
import { api, getKey, clearKey } from "@/lib/realtime";
import { TEMPLATES } from "@/lib/templates";
import { AVATARS, AvatarBadge } from "@/lib/avatars";
import { FORMAT_INFO, Format } from "@/lib/types";
import { LANGS, t, useLang } from "@/lib/i18n";
import { tx } from "@/lib/i18n-extra";
import { toast } from "@/components/base/toast/toast";

type Row = { id: string; title: string; format: Format; updated_at: string; count: number; theme: string };

interface GameTab {
  id: string;
  format: Format;
  emoji: string;
  name: string;
  isNew?: boolean;
  defaultTitle: string;
  desc: string;
  howItPlays: string;
  defaultCount: number;
  countLabel: string;
  counts?: number[];
  teams: boolean;
  topic: string;
  variants?: { id: string; label: string; topic: string; title: string }[];
}

const GAME_TABS: GameTab[] = [
  {
    id: "bingo",
    format: "bingo",
    emoji: "🎱",
    name: "Live Bingo",
    isNew: true,
    defaultTitle: "Christmas Bingo",
    desc: "Every phone gets a unique 5×5 holiday Bingo card.",
    howItPlays: "Draw tiles on TV — players tap their cards and call BINGO!",
    defaultCount: 32,
    countLabel: "Tiles",
    counts: [24, 28, 32, 36],
    teams: false,
    topic: "mix",
  },
  {
    id: "board",
    format: "board",
    emoji: "🎛️",
    name: "Jeopardy",
    defaultTitle: "Christmas Jeopardy",
    desc: "5×5 category board from 100 to 500 pts + Final Wager.",
    howItPlays: "Pick a category & point tile, then buzz in on phones.",
    defaultCount: 5,
    countLabel: "Categories",
    teams: true,
    topic: "mix",
  },
  {
    id: "top",
    format: "top",
    emoji: "👨‍👩‍👧‍👦",
    name: "Family Feud",
    defaultTitle: "Christmas Family Feud",
    desc: "Guess the most popular holiday survey answers before 3 strikes.",
    howItPlays: "Two teams face off with buzzers while tiles flip on TV.",
    defaultCount: 6,
    countLabel: "Rounds",
    counts: [4, 6, 8],
    teams: true,
    topic: "feud_family",
  },
  {
    id: "mostlikely",
    format: "mostlikely",
    emoji: "🕵️",
    name: "Most Likely To",
    isNew: true,
    defaultTitle: "Most Likely To",
    desc: "Vote for real players in the room on funny Christmas prompts.",
    howItPlays: "Everyone taps a player's avatar on their phone to vote.",
    defaultCount: 12,
    countLabel: "Prompts",
    counts: [8, 12, 16, 20],
    teams: false,
    topic: "mix",
  },
  {
    id: "impostor",
    format: "impostor",
    emoji: "🎭",
    name: "Secret Grinch",
    isNew: true,
    defaultTitle: "Secret Grinch",
    desc: "Everyone gets the same secret holiday word except 1 hidden Grinch!",
    howItPlays: "Peek your secret role on your phone, give 1 clue, then vote!",
    defaultCount: 10,
    countLabel: "Rounds",
    counts: [6, 10, 15],
    teams: false,
    topic: "mix",
  },
  {
    id: "wheel",
    format: "wheel",
    emoji: "🎡",
    name: "Holiday Wheel",
    isNew: true,
    defaultTitle: "Holiday Wheel",
    desc: "Spin the wheel, reveal letters, and solve Christmas phrases.",
    howItPlays: "Spin on TV, click letters, and buzz in on phones to solve!",
    defaultCount: 8,
    countLabel: "Puzzles",
    counts: [6, 8, 12],
    teams: true,
    topic: "mix",
  },
  {
    id: "price",
    format: "price",
    emoji: "💰",
    name: "Price is Right",
    isNew: true,
    defaultTitle: "Price is Right",
    desc: "Guess the price of festive gifts — closest without going over wins!",
    howItPlays: "Players enter their dollar guess ($) on their phone.",
    defaultCount: 10,
    countLabel: "Items",
    counts: [8, 10, 15],
    teams: false,
    topic: "mix",
  },
  {
    id: "mc",
    format: "mc",
    emoji: "🎯",
    name: "Trivia Quiz",
    defaultTitle: "Christmas Trivia",
    desc: "Timed quiz with speed bonuses — Classic, True/False & Would You Rather.",
    howItPlays: "Tap A, B, C or D on phones — faster answers score more!",
    defaultCount: 10,
    countLabel: "Questions",
    counts: [6, 8, 10, 12, 15],
    teams: false,
    topic: "mix",
    variants: [
      { id: "mix", label: "🎄 Classic Trivia", topic: "mix", title: "Christmas Trivia" },
      { id: "truefalse", label: "🤔 True or False", topic: "truefalse", title: "True or False" },
      { id: "wyr", label: "⚖️ Would You Rather", topic: "would_you_rather", title: "Would You Rather" },
      { id: "poll", label: "🎭 Holiday Poll", topic: "most_likely", title: "Holiday Poll" },
      { id: "kids", label: "🦌 Kids Quiz", topic: "kids", title: "Kids Christmas Quiz" },
      { id: "office", label: "🥂 Office Party", topic: "party", title: "Office Christmas Quiz" },
    ],
  },
  {
    id: "buzzer",
    format: "buzzer",
    emoji: "🔔",
    name: "Speed Buzzer",
    defaultTitle: "Emoji Movies",
    desc: "Fastest-finger phone buzzers for Emoji Movies, Songs, Lyrics & Riddles.",
    howItPlays: "Phones become red buzzers — first to buzz answers out loud!",
    defaultCount: 8,
    countLabel: "Clues",
    counts: [6, 8, 10, 12],
    teams: false,
    topic: "emoji_movies",
    variants: [
      { id: "emoji_movies", label: "🍿 Emoji Movies", topic: "emoji_movies", title: "Emoji Movies" },
      { id: "emoji_songs", label: "🎶 Emoji Songs", topic: "emoji_songs", title: "Emoji Songs" },
      { id: "lyrics", label: "🎤 Finish the Lyric", topic: "lyrics", title: "Finish the Lyric" },
      { id: "riddles", label: "🎁 Holiday Riddles", topic: "riddles", title: "Holiday Riddles" },
    ],
  },
];

function Dashboard() {
  const r = useRouter();
  const [lang, setLang] = useLang();
  const tr = t(lang);
  const ex = tx(lang);
  const [games, setGames] = useState<Row[] | null>(null);
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState("");
  const [showKey, setShowKey] = useState(false);

  const [activeTabId, setActiveTabId] = useState<string>("bingo");
  const [variantId, setVariantId] = useState<string>("");
  const [customTitle, setCustomTitle] = useState<string>("Christmas Bingo");
  const [genCount, setGenCount] = useState<number>(32);
  const [genTheme, setGenTheme] = useState<string>("pine");
  const [showPersonalize, setShowPersonalize] = useState<boolean>(false);
  const [groupName, setGroupName] = useState<string>("");
  const [guestNames, setGuestNames] = useState<string>("");

  const activeTab = GAME_TABS.find((t) => t.id === activeTabId) || GAME_TABS[0];

  useEffect(() => {
    setGenCount(activeTab.defaultCount);
    if (activeTab.variants?.length) {
      setVariantId(activeTab.variants[0].id);
      setCustomTitle(activeTab.variants[0].title);
    } else {
      setVariantId("");
      setCustomTitle(activeTab.defaultTitle);
    }
  }, [activeTab]);

  useEffect(() => {
    if (!getKey()) {
      r.replace("/redeem");
      return;
    }
    api<{ email: string }>("/api/me")
      .then((m) => setEmail(m.email))
      .catch(() => r.replace("/redeem"));
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function load() {
    try {
      setGames((await api<{ games: Row[] }>("/api/games")).games);
    } catch (e) {
      setErr((e as Error).message);
    }
  }

  async function create(body: object, tag: string, goDirectToHost = false) {
    setBusy(tag);
    try {
      const { game } = await api<{ game: { id: string } }>("/api/games", {
        method: "POST",
        body: JSON.stringify(body),
      });
      toast.success("Game ready! 🎄");
      r.push(goDirectToHost ? `/host/${game.id}` : `/edit/${game.id}`);
    } catch (e) {
      setErr((e as Error).message);
      setBusy("");
    }
  }

  async function del(id: string) {
    if (!confirm("Delete this game? This cannot be undone.")) return;
    await api(`/api/games/${id}`, { method: "DELETE" });
    load();
  }

  function handleBuildGame(playImmediately: boolean) {
    const v = activeTab.variants?.find((x) => x.id === variantId);
    const baseTitle = customTitle.trim() || activeTab.defaultTitle;
    const gName = groupName.trim();
    const finalTitle =
      gName && !baseTitle.toLowerCase().includes(gName.toLowerCase())
        ? `${gName} · ${baseTitle}`
        : baseTitle;
    create(
      {
        generate: true,
        format: activeTab.format,
        topic: v?.topic || activeTab.topic,
        count: genCount,
        theme: genTheme,
        teams: activeTab.teams,
        title: finalTitle,
        lang,
        groupName: groupName.trim() || undefined,
        guests: guestNames.trim() || undefined,
      },
      playImmediately ? "build-play" : "build-edit",
      playImmediately
    );
  }

  return (
    <Stage theme="pine">
      <Header
        right={
          <>
            <button
              className="px-3 py-1.5 rounded-full text-xs font-semibold text-cream-100/80 hover:text-white hover:bg-white/10 transition"
              onClick={() => setShowKey(!showKey)}
            >
              {showKey ? `Key: ${getKey()}` : tr.accessKey}
            </button>
            <button
              className="btn btn-ghost text-xs !px-3.5 !py-1.5"
              onClick={() => {
                clearKey();
                r.push("/");
              }}
            >
              {tr.signOut}
            </button>
          </>
        }
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-24">
        {/* Clean Compact Studio Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-gold-300">
              {tr.studioEyebrow} · {email}
            </span>
            <h1 className="font-display text-3xl md:text-4xl text-cream-50 mt-1">
              {tr.studioHeading}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-cream-200/75 bg-white/8 border border-white/15 rounded-full px-3.5 py-1.5">
              {tr.studioBadge}
            </span>
            <div className="inline-flex items-center gap-1 bg-black/30 border border-white/15 rounded-full p-1">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold transition ${
                    lang === l.code ? "bg-gold-400 text-ink shadow" : "text-cream-100/75 hover:text-white"
                  }`}
                >
                  {l.flag} {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {err && <p className="mb-4 text-gold-400 font-bold">{err}</p>}

        {/* TOP HORIZONTAL 9-GAME TAB BAR */}
        <div className="rounded-2xl bg-black/35 border border-white/15 p-1.5">
          <div className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none]">
            {GAME_TABS.map((t) => {
              const active = t.id === activeTabId;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTabId(t.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-bold transition whitespace-nowrap ${
                    active
                      ? "bg-gradient-to-b from-cran-500 to-cran-600 text-white shadow-md ring-1 ring-gold-400/80"
                      : "text-cream-100/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <span>{t.emoji}</span>
                  <span>{ex.games[t.format]?.short || t.name}</span>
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

        {/* SELECTED GAME BUILDER CARD */}
        <section className="mt-4 rounded-3xl bg-gradient-to-br from-pine-900/95 via-pine-900/85 to-black/40 border border-gold-400/50 p-6 md:p-7 shadow-2xl">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-white/12">
            <div>
              <div className="inline-flex items-center gap-2 text-2xl md:text-3xl font-display text-cream-50">
                <span>{activeTab.emoji}</span>
                <span>{ex.games[activeTab.format]?.title || activeTab.name}</span>
              </div>
              <p className="text-sm text-cream-100/80 mt-1">{ex.games[activeTab.format]?.desc || activeTab.desc}</p>
              <p className="text-xs text-gold-300 font-semibold mt-1">📱 {activeTab.howItPlays}</p>
            </div>
          </div>

          {activeTab.variants && (
            <div className="mt-4">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-300 block mb-2">
                {tr.chooseStyle}
              </span>
              <div className="flex flex-wrap gap-2">
                {activeTab.variants.map((v) => {
                  const active = variantId === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setVariantId(v.id);
                        setCustomTitle(v.title);
                      }}
                      className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold border transition ${
                        active
                          ? "bg-gold-400 text-ink border-gold-300 shadow"
                          : "bg-white/8 text-cream-100 border-white/15 hover:border-gold-400/50"
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid md:grid-cols-[1fr_auto_auto] gap-4 items-end mt-5">
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
                {tr.gameTitle}
              </span>
              <input
                className="input mt-1 font-serif text-lg"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder="e.g. Smith Family Christmas Night"
              />
            </label>

            {activeTab.counts && (
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
                  {activeTab.countLabel}
                </span>
                <select
                  className="input mt-1 font-bold"
                  value={genCount}
                  onChange={(e) => setGenCount(Number(e.target.value))}
                >
                  {activeTab.counts.map((n) => (
                    <option key={n} value={n}>
                      {n} {activeTab.countLabel.toLowerCase()}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
                {tr.backdropTheme}
              </span>
              <select
                className="input mt-1 font-bold"
                value={genTheme}
                onChange={(e) => setGenTheme(e.target.value)}
              >
                <option value="pine">{ex.themes.pine}</option>
                <option value="cranberry">{ex.themes.cranberry}</option>
                <option value="midnight">{ex.themes.midnight}</option>
                <option value="burgundy">{ex.themes.burgundy}</option>
                <option value="teal">{ex.themes.teal}</option>
              </select>
            </label>
          </div>

          {/* Optional Quick Personalize */}
          <div className="mt-4 pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => setShowPersonalize((v) => !v)}
              className="text-xs font-bold text-gold-300 hover:text-gold-200 inline-flex items-center gap-1.5 transition"
            >
              <span>✨ {showPersonalize ? tr.personalizeClose : tr.personalizeOpen}</span>
              <span className="opacity-70">{showPersonalize ? "▲" : "▼"}</span>
            </button>

            {showPersonalize && (
              <div className="grid sm:grid-cols-2 gap-3 mt-3 bg-black/20 rounded-2xl p-3.5 border border-white/10">
                <label className="block">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cream-200/80">
                    {tr.groupNameLabel}
                  </span>
                  <input
                    className="input mt-1 text-sm"
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                    placeholder="e.g. The Smiths, Marketing Team"
                    maxLength={50}
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cream-200/80">
                    {tr.guestNamesLabel}
                  </span>
                  <input
                    className="input mt-1 text-sm"
                    value={guestNames}
                    onChange={(e) => setGuestNames(e.target.value)}
                    placeholder="e.g. Mom, Dad, Sarah, Mike"
                    maxLength={180}
                  />
                </label>
                <p className="sm:col-span-2 text-[11px] text-cream-200/65">
                  {tr.personalizeNote}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3 mt-5 justify-end">
            <button
              type="button"
              disabled={!!busy}
              onClick={() => handleBuildGame(false)}
              className="btn btn-ghost text-sm px-6 py-3"
            >
              {busy === "build-edit" ? tr.building : tr.editQuestions}
            </button>
            <button
              type="button"
              disabled={!!busy}
              onClick={() => handleBuildGame(true)}
              className="btn btn-gold text-base px-8 py-3 shadow-lg"
            >
              {busy === "build-play" ? tr.opening : tr.playLiveTv}
            </button>
          </div>
        </section>

        {/* MY SAVED GAMES */}
        <section className="mt-12">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl md:text-3xl text-gold-300">
                {ex.myGamesHeading} ({games?.length ?? 0})
              </h2>
              <p className="text-xs sm:text-sm text-cream-200/75">
                {ex.myGamesSub}
              </p>
            </div>
          </div>

          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {games === null && <p className="text-cream-200/70">{ex.loadingGames}</p>}
            {games?.length === 0 && (
              <div className="col-span-full rounded-2xl bg-white/[0.06] border border-white/12 p-6 text-center text-cream-100/80 text-sm">
                {ex.noGamesYet}
              </div>
            )}
            {games?.map((g, idx) => (
              <div
                key={g.id}
                className={`rounded-2xl p-5 flex flex-col justify-between border shadow-lg ${
                  idx % 2 === 0
                    ? "bg-white/[0.08] border-white/15 text-cream-50"
                    : "bg-cran-700/40 border-gold-400/30 text-cream-50"
                }`}
              >
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-black/30 text-gold-300 px-2.5 py-1 rounded-full">
                    {ex.games[g.format]?.short || FORMAT_INFO[g.format]?.name || g.format} · {g.count}
                  </span>
                  <h3 className="font-serif text-xl text-white mt-2">{g.title}</h3>
                </div>
                <div className="mt-5 flex gap-2">
                  <Link href={`/host/${g.id}`} className="btn btn-gold flex-1 text-sm !py-2">
                    {ex.playLive}
                  </Link>
                  <Link href={`/edit/${g.id}`} className="btn btn-ghost text-sm !py-2">
                    {ex.editBtn}
                  </Link>
                  <button
                    onClick={() => del(g.id)}
                    className="btn btn-ghost !px-3 !py-2 text-sm"
                    aria-label="Delete"
                  >
                    🗑
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 17 READY PACKS */}
        <section className="mt-14">
          <h2 className="font-display text-2xl md:text-3xl text-gold-300">
            {ex.readyPacksHeading}
          </h2>
          <p className="text-cream-200/75 text-xs sm:text-sm">
            {ex.readyPacksSub}
          </p>
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {TEMPLATES.map((t, i) => {
              const isNew = ["bingo", "mostlikely", "impostor", "wheel", "price"].includes(t.format);
              return (
                <button
                  key={t.slug}
                  disabled={!!busy}
                  onClick={() => create({ template: t.slug }, t.slug)}
                  className={`text-left rounded-2xl p-5 border transition flex flex-col justify-between shadow-md ${
                    isNew
                      ? "bg-gradient-to-br from-cran-700/75 to-pine-900/90 border-gold-400/60 hover:border-gold-400"
                      : i % 2 === 0
                      ? "bg-white/[0.06] border-white/12 hover:border-gold-400/60"
                      : "bg-pine-800/60 border-white/12 hover:border-gold-400/60"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-black/30 text-gold-300 px-2.5 py-0.5 rounded-full">
                        {FORMAT_INFO[t.format].name}
                      </span>
                      {isNew && (
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-gold-400 text-ink">
                          New
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-xl text-white mt-2">{t.title}</h3>
                  </div>
                  <p className="text-xs text-gold-300 font-bold mt-4">
                    {busy === t.slug ? ex.creating : ex.addPack}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 20 HOLIDAY AVATARS */}
        <section className="mt-14 rounded-3xl bg-white/[0.05] border border-white/12 p-6">
          <div className="mb-4">
            <h3 className="font-display text-2xl text-cream-50">
              {ex.avatarsHeading}
            </h3>
            <p className="text-xs sm:text-sm text-cream-200/75">
              {ex.avatarsSub}
            </p>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-2.5">
            {AVATARS.map((av) => (
              <div
                key={av.id}
                className="flex flex-col items-center bg-black/25 border border-white/10 rounded-2xl p-2 text-center"
              >
                <AvatarBadge id={av.id} size="md" />
                <span className="text-[11px] font-bold text-cream-50 mt-1 truncate w-full">
                  {av.name}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </Stage>
  );
}

export default function Page() {
  return (
    <Suspense>
      <Dashboard />
    </Suspense>
  );
}
