"use client";
import { useState } from "react";
import { AvatarBadge } from "@/lib/avatars";
import { t, useLang, type Lang } from "@/lib/i18n";

function parseTitles(gameTitle: string, defaultTop: string): { topLabel: string; gameLabel: string } {
  const parts = gameTitle
    .split(" · ")
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    return {
      topLabel: parts[0].toUpperCase().slice(0, 32),
      gameLabel: parts.slice(1).join(" · ").slice(0, 36),
    };
  }
  return {
    topLabel: defaultTop,
    gameLabel: gameTitle.trim().slice(0, 36) || "Christmas Party Game",
  };
}

export function WinnerCard({
  name,
  avatar,
  rank,
  score,
  gameTitle,
  lang: propLang,
}: {
  name: string;
  avatar?: string;
  rank: number;
  score: number;
  gameTitle: string;
  lang?: Lang;
}) {
  const [savedLang] = useLang();
  const activeLang = propLang || savedLang;
  const tr = t(activeLang);
  const [saving, setSaving] = useState(false);
  const { topLabel, gameLabel } = parseTitles(gameTitle, tr.defaultTopLabel);

  async function saveCard() {
    setSaving(true);
    try {
      const resolvedFont =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--font-bricolage")
          .trim() || '"Bricolage Grotesque", system-ui, sans-serif';

      if (document.fonts) {
        await Promise.allSettled([
          document.fonts.load(`600 32px ${resolvedFont}`),
          document.fonts.load(`700 44px ${resolvedFont}`),
          document.fonts.load(`800 96px ${resolvedFont}`),
        ]);
      }

      // 9:16 vertical phone / Story canvas (1080 × 1920)
      const W = 1080;
      const H = 1920;
      const c = document.createElement("canvas");
      c.width = W;
      c.height = H;
      const g = c.getContext("2d")!;

      // Deep pine-to-emerald festive backdrop
      const bg = g.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#145340");
      bg.addColorStop(0.52, "#08271E");
      bg.addColorStop(1, "#04140F");
      g.fillStyle = bg;
      g.fillRect(0, 0, W, H);

      // Warm golden radial glow behind trophy & score card
      const glow = g.createRadialGradient(W / 2, 620, 60, W / 2, 620, 640);
      glow.addColorStop(0, "rgba(240, 201, 110, 0.28)");
      glow.addColorStop(0.6, "rgba(240, 201, 110, 0.06)");
      glow.addColorStop(1, "rgba(240, 201, 110, 0)");
      g.fillStyle = glow;
      g.fillRect(0, 0, W, H);

      // Subtle snow sparkles
      const flakes: [number, number, number, number][] = [
        [140, 260, 5, 0.45],
        [930, 310, 6, 0.4],
        [210, 520, 4, 0.35],
        [870, 560, 5, 0.35],
        [130, 1460, 5, 0.3],
        [950, 1520, 6, 0.35],
        [230, 1690, 4, 0.28],
        [840, 1660, 4, 0.28],
        [540, 130, 4, 0.3],
      ];
      for (const [x, y, r, a] of flakes) {
        g.fillStyle = `rgba(255, 251, 243, ${a})`;
        g.beginPath();
        g.arc(x, y, r, 0, Math.PI * 2);
        g.fill();
      }

      // Outer & inner refined gold frame
      g.strokeStyle = "#F0C96E";
      g.lineWidth = 6;
      g.strokeRect(48, 48, W - 96, H - 96);

      g.strokeStyle = "rgba(240, 201, 110, 0.32)";
      g.lineWidth = 2;
      g.strokeRect(66, 66, W - 132, H - 132);

      g.textAlign = "center";
      g.textBaseline = "middle";

      // Top Group Name / Eyebrow pill (never store name)
      g.font = `700 30px ${resolvedFont}`;
      const pillText = topLabel;
      const pillW = Math.min(820, Math.max(420, g.measureText(pillText).width + 110));
      const pillX = (W - pillW) / 2;
      g.fillStyle = "rgba(240, 201, 110, 0.13)";
      g.beginPath();
      g.roundRect(pillX, 142, pillW, 76, 38);
      g.fill();
      g.strokeStyle = "rgba(240, 201, 110, 0.55)";
      g.lineWidth = 2.5;
      g.stroke();

      g.fillStyle = "#F6DC9C";
      g.fillText(pillText, W / 2, 181);

      // Soft halo behind trophy
      g.fillStyle = "rgba(240, 201, 110, 0.12)";
      g.beginPath();
      g.arc(W / 2, 470, 150, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = "rgba(240, 201, 110, 0.35)";
      g.lineWidth = 3;
      g.stroke();

      // Medal / Trophy
      g.font = "168px system-ui, sans-serif";
      g.fillText(rank === 1 ? "🏆" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : "🎄", W / 2, 478);

      // Main Headline
      g.fillStyle = "#FFFBF3";
      g.font = `800 76px ${resolvedFont}`;
      g.fillText(
        rank === 1 ? tr.championHeadline : tr.finishedRank.replace("{rank}", String(rank)),
        W / 2,
        710
      );

      // Sub-label
      g.fillStyle = "#F0C96E";
      g.font = `600 30px ${resolvedFont}`;
      g.fillText(rank === 1 ? tr.officialWinner : tr.officialLeaderboard, W / 2, 785);

      // Cream Center Score Card
      g.save();
      g.shadowColor = "rgba(0, 0, 0, 0.38)";
      g.shadowBlur = 45;
      g.shadowOffsetY = 18;
      g.fillStyle = "#FFFBF3";
      g.beginPath();
      g.roundRect(108, 880, W - 216, 460, 48);
      g.fill();
      g.restore();

      // Player Name (auto-fit font size)
      const displayName = name.slice(0, 20);
      const nameSize = displayName.length > 14 ? 62 : 78;
      g.fillStyle = "#0E3B2E";
      g.font = `800 ${nameSize}px ${resolvedFont}`;
      g.fillText(displayName, W / 2, 1020);

      // Gold accent divider inside cream card
      g.fillStyle = "#E8B850";
      g.beginPath();
      g.roundRect(W / 2 - 90, 1102, 180, 5, 3);
      g.fill();

      // Points readout
      g.fillStyle = "#B5283B";
      g.font = `800 112px ${resolvedFont}`;
      g.fillText(`${score.toLocaleString()} PTS`, W / 2, 1218);

      // Game title below card
      g.fillStyle = "#F6DC9C";
      g.font = `700 44px ${resolvedFont}`;
      g.fillText(gameLabel, W / 2, 1495);

      // Festive star divider
      g.fillStyle = "rgba(240, 201, 110, 0.55)";
      g.font = `600 28px ${resolvedFont}`;
      g.fillText("✦   ✦   ✦", W / 2, 1585);

      // Subtle clean URL footer
      g.fillStyle = "rgba(255, 251, 243, 0.55)";
      g.font = `600 28px ${resolvedFont}`;
      g.fillText("christmasparty.live", W / 2, 1775);

      const blob = await new Promise<Blob | null>((res) => c.toBlob(res, "image/png"));
      if (!blob) return;

      const file = new File([blob], "christmas-party-winner.png", { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `${name} — ${gameTitle}`,
          text:
            rank === 1
              ? `🏆 I won ${gameTitle} with ${score.toLocaleString()} pts!`
              : `🎄 I finished #${rank} in ${gameTitle} with ${score.toLocaleString()} pts!`,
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
    <div
      className="flex-1 flex flex-col items-center justify-center p-5 text-center max-w-sm mx-auto w-full"
      style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
    >
      <div className="pop w-full rounded-3xl bg-gradient-to-b from-white/12 to-black/30 border-2 border-gold-400/70 p-6 shadow-2xl">
        <span className="inline-block rounded-full bg-gold-400/15 border border-gold-400/40 px-3.5 py-1 text-[11px] font-bold tracking-widest uppercase text-gold-300 mb-4">
          {topLabel}
        </span>

        <div className="flex justify-center mb-3">
          <AvatarBadge id={avatar} size="xl" />
        </div>
        <p className="text-4xl">{rank === 1 ? "🏆" : rank === 2 ? "🥈" : rank === 3 ? "🥉" : "🎄"}</p>
        <h2 className="font-extrabold text-3xl text-white mt-2 tracking-tight">
          {rank === 1 ? tr.youWon : tr.youFinished.replace("{rank}", String(rank))}
        </h2>
        <p className="font-extrabold text-4xl text-gold-300 mt-1">{score.toLocaleString()} pts</p>
        <p className="text-xs text-cream-200/80 mt-1.5 font-semibold">{gameLabel}</p>

        <button
          type="button"
          onClick={saveCard}
          disabled={saving}
          className="btn btn-gold w-full text-sm mt-6 shadow-lg"
        >
          {saving ? tr.preparingCard : tr.saveShareStory}
        </button>
      </div>
    </div>
  );
}
