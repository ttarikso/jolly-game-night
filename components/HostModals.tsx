"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import QRCode from "qrcode";
import { api } from "@/lib/realtime";
import { TEMPLATES } from "@/lib/templates";
import { FORMAT_INFO, Format, Game } from "@/lib/types";

function ModalOverlay({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] bg-black/75 grid place-items-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      {children}
    </div>,
    document.body
  );
}

export function RemoteModal({
  url,
  onClose,
}: {
  url: string;
  onClose: () => void;
}) {
  const [qr, setQr] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (url) {
      QRCode.toDataURL(url, {
        margin: 1,
        width: 280,
        color: { dark: "#0E3B2E", light: "#FFFBF3" },
      }).then(setQr);
    }
  }, [url]);

  return (
    <ModalOverlay onClose={onClose}>
      <div className="card p-6 max-w-sm w-full text-center space-y-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <span className="label !text-cran-600">📱 Host with Your Phone</span>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-cream-200 hover:bg-cream-300 text-ink font-bold text-sm transition"
          >
            ✕
          </button>
        </div>
        <h3 className="font-display text-2xl text-pine-900">Host-Only Phone Remote</h3>
        <div className="rounded-xl bg-cran-600/10 border border-cran-600/30 px-3.5 py-2.5 text-xs text-cran-700 font-semibold leading-relaxed">
          ⚠️ <b>For the Host ONLY!</b> Only the host should scan this private QR code. Players should join with the 6-digit Game PIN, not this code.
        </div>
        <p className="text-xs text-ink/70">
          Control Next, Reveal, Strike, and Bingo Draw right from your own phone on the couch.
        </p>
        {qr && <img src={qr} alt="Host-only remote QR" className="mx-auto w-52 h-52 rounded-xl border border-cream-200" />}
        <button
          type="button"
          className="btn btn-gold w-full text-sm"
          onClick={() => {
            navigator.clipboard?.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          }}
        >
          {copied ? "✓ Host Remote Link Copied!" : "Copy Private Host Link"}
        </button>
      </div>
    </ModalOverlay>
  );
}

type SavedRow = { id: string; title: string; format: Format; count: number };

export function SwitchGameModal({
  currentId,
  onPickGame,
  onClose,
}: {
  currentId: string;
  onPickGame: (game: Game, keepScores: boolean) => void;
  onClose: () => void;
}) {
  const [saved, setSaved] = useState<SavedRow[]>([]);
  const [keepScores, setKeepScores] = useState(true);
  const [loading, setLoading] = useState(true);
  const [picking, setPicking] = useState("");

  useEffect(() => {
    api<{ games: SavedRow[] }>("/api/games")
      .then((d) => setSaved(d.games || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  async function pickSaved(id: string) {
    setPicking(id);
    try {
      const { game } = await api<{ game: Game }>(`/api/games/${id}`);
      onPickGame(game, keepScores);
    } finally {
      setPicking("");
    }
  }

  function pickTemplate(slug: string) {
    const t = TEMPLATES.find((x) => x.slug === slug);
    if (!t) return;
    const ephemeralGame: Game = {
      id: `tpl-${t.slug}`,
      license_id: "local",
      title: t.title,
      format: t.format,
      teams: t.teams,
      theme: t.theme,
      data: structuredClone(t.data),
      updated_at: new Date().toISOString(),
    };
    onPickGame(ephemeralGame, keepScores);
  }

  return (
    <ModalOverlay onClose={onClose}>
      <div
        className="card p-6 max-w-2xl w-full max-h-[86vh] overflow-y-auto space-y-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="label !text-cran-600">🔗 Same Room · Same PIN · Zero Re-Scan</span>
            <h3 className="font-display text-2xl sm:text-3xl text-pine-900 mt-0.5">
              Play Another Game With Everyone
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-cream-200 hover:bg-cream-300 text-ink font-bold text-sm shrink-0 transition"
          >
            ✕
          </button>
        </div>

        <label className="flex items-center gap-2.5 rounded-xl bg-cream-100 border border-cream-200 px-4 py-2.5 text-sm font-semibold text-pine-900 cursor-pointer">
          <input
            type="checkbox"
            className="w-4 h-4 accent-cran-600"
            checked={keepScores}
            onChange={(e) => setKeepScores(e.target.checked)}
          />
          Keep everyone&apos;s current party scores into the next game
        </label>

        {!loading && saved.length > 0 && (
          <div>
            <p className="label mb-2">Your Saved Games</p>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {saved.map((g) => (
                <button
                  key={g.id}
                  disabled={!!picking}
                  onClick={() => pickSaved(g.id)}
                  className={`text-left rounded-xl p-3.5 border-2 transition ${
                    g.id === currentId
                      ? "border-cran-600 bg-cran-600/5"
                      : "border-cream-200 hover:border-pine-700 bg-white"
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase text-cran-600">
                    {FORMAT_INFO[g.format]?.name || g.format}
                  </span>
                  <div className="font-serif text-base font-bold text-pine-900 truncate">{g.title}</div>
                  <span className="text-xs text-ink/60">{picking === g.id ? "Loading…" : "Launch now →"}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="label mb-2">Instant Play Any of the 17 Ready Holiday Packs</p>
          <div className="grid sm:grid-cols-2 gap-2">
            {TEMPLATES.map((t) => (
              <button
                key={t.slug}
                onClick={() => pickTemplate(t.slug)}
                className="text-left rounded-xl p-3 border border-cream-200 hover:border-cran-600 hover:bg-cream-100 bg-white transition flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="font-serif text-sm font-bold text-pine-900 truncate">{t.title}</div>
                  <div className="text-[10px] font-bold uppercase text-ink/60">{FORMAT_INFO[t.format].name}</div>
                </div>
                <span className="text-xs font-bold text-cran-600 shrink-0">▶ Play</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </ModalOverlay>
  );
}
