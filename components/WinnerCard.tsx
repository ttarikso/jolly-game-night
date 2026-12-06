"use client";
import { useState } from "react";
import { AvatarBadge } from "@/lib/avatars";
import { BRAND } from "@/lib/brand";

export function WinnerCard({
  name,
  avatar,
  rank,
  score,
  gameTitle,
}: {
  name: string;
  avatar?: string;
  rank: number;
  score: number;
  gameTitle: string;
}) {
  const [saving, setSaving] = useState(false);

  async function saveCard() {
    setSaving(true);
    try {
      const c = document.createElement("canvas");
      c.width = 1080;
      c.height = 1350;
      const g = c.getContext("2d")!;

      // Festive pine-to-emerald gradient background
      const bg = g.createLinearGradient(0, 0, 0, 1350);
      bg.addColorStop(0, "#124938");
      bg.addColorStop(0.55, "#08241C");
      bg.addColorStop(1, "#04140F");
      g.fillStyle = bg;
      g.fillRect(0, 0, 1080, 1350);

      // Soft warm glow
      const glow = g.createRadialGradient(540, 480, 40, 540, 480, 460);
      glow.addColorStop(0, "rgba(240, 201, 110, 0.25)");
      glow.addColorStop(1, "rgba(240, 201, 110, 0)");
      g.fillStyle = glow;
      g.fillRect(0, 0, 1080, 1350);

      // Gold frame border
      g.strokeStyle = "#F0C96E";
      g.lineWidth = 6;
      g.strokeRect(48, 48, 984, 1254);

      // Top Brand eyebrow
      g.textAlign = "center";
      g.fillStyle = "#F0C96E";
      g.font = "700 28px system-ui, -apple-system, sans-serif";
      g.fillText("DIGITARMERCATO  •  GAME ZONE", 540, 135);

      // Medal / Trophy
      g.font = "140px system-ui, sans-serif";
      g.fillText(rank === 1 ? "🏆" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : "🎄", 540, 340);

      // Rank Headline
      g.fillStyle = "#FFFBF3";
      g.font = "900 72px system-ui, -apple-system, sans-serif";
      g.fillText(rank === 1 ? "CHRISTMAS CHAMPION!" : `FINISHED #${rank}!`, 540, 460);

      // Cream Card Box for Player Name + Score
      g.fillStyle = "#FFFBF3";
      g.beginPath();
      g.roundRect(120, 540, 840, 360, 42);
      g.fill();

      g.fillStyle = "#0E3B2E";
      g.font = "800 68px Georgia, serif";
      g.fillText(name.slice(0, 20), 540, 680);

      g.fillStyle = "#B5283B";
      g.font = "900 96px system-ui, -apple-system, sans-serif";
      g.fillText(`${score.toLocaleString()} PTS`, 540, 815);

      // Game title
      g.fillStyle = "#F6DC9C";
      g.font = "700 38px Georgia, serif";
      g.fillText(gameTitle.slice(0, 36), 540, 1030);

      // Subtle footer URL
      g.fillStyle = "rgba(255,251,243,0.7)";
      g.font = "600 28px system-ui, -apple-system, sans-serif";
      g.fillText("Played live on christmasparty.live", 540, 1220);

      const blob = await new Promise<Blob | null>((res) => c.toBlob(res, "image/png"));
      if (!blob) return;

      const file = new File([blob], "christmas-party-winner.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `${name} — ${gameTitle}`,
          text: rank === 1 ? `🏆 I won ${gameTitle} with ${score} pts!` : `🎄 I scored ${score} pts in ${gameTitle}!`,
        });
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "christmas-party-winner.png";
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
      }
    } catch {
      // User dismissed share sheet — ignore quietly
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-5 text-center max-w-sm mx-auto w-full gap-4">
      <div className="pop w-full rounded-3xl bg-gradient-to-b from-white/12 to-black/30 border-2 border-gold-400/70 p-6 shadow-2xl">
        <div className="flex justify-center mb-3">
          <AvatarBadge id={avatar} size="xl" />
        </div>
        <p className="text-4xl">{rank === 1 ? "🏆" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : "🎄"}</p>
        <h2 className="font-display text-3xl text-white mt-2">
          {rank === 1 ? "You Won!" : `You Finished #${rank}`}
        </h2>
        <p className="font-block text-3xl text-gold-300 mt-1">{score.toLocaleString()} pts</p>
        <p className="text-xs text-cream-200/75 mt-1">{gameTitle}</p>

        <button
          type="button"
          onClick={saveCard}
          disabled={saving}
          className="btn btn-gold w-full text-sm mt-5 shadow-lg"
        >
          {saving ? "Preparing Card…" : "📸 Save / Share Winner Card"}
        </button>
      </div>

      {/* Tasteful, subtle organic Etsy growth strip — only visible after the game finishes */}
      <a
        href={BRAND.etsy}
        target="_blank"
        rel="noreferrer"
        className="w-full rounded-2xl bg-white/[0.06] hover:bg-white/12 border border-white/15 px-4 py-3 text-left transition flex items-center justify-between gap-3"
      >
        <div>
          <p className="text-xs font-bold text-cream-50">Loved tonight&apos;s game?</p>
          <p className="text-[11px] text-cream-200/75">Host all 9 Christmas games at your own party</p>
        </div>
        <span className="shrink-0 text-xs font-extrabold text-gold-300 whitespace-nowrap">
          View on Etsy →
        </span>
      </a>
    </div>
  );
}
