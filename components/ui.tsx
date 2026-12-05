import Link from "next/link";
import { BRAND } from "@/lib/brand";

function BrandCrest({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="dm-crimson" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D83145" />
          <stop offset="55%" stopColor="#A6192B" />
          <stop offset="100%" stopColor="#6B0D1A" />
        </linearGradient>
        <linearGradient id="dm-gold" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0C2" />
          <stop offset="50%" stopColor="#F0C96E" />
          <stop offset="100%" stopColor="#C48F2D" />
        </linearGradient>
        <radialGradient id="dm-glow" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFF5D6" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Outer scalloped luxury medal / ornament frame */}
      <rect x="4" y="4" width="56" height="56" rx="16" fill="url(#dm-crimson)" stroke="url(#dm-gold)" strokeWidth="2.2" />
      <rect x="8.5" y="8.5" width="47" height="47" rx="12" stroke="#F6DC9C" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="32" cy="30" r="20" fill="url(#dm-glow)" />
      {/* 8-point Christmas North Star */}
      <path
        d="M32 13L35.4 25.4L47 22L38.6 31L47 40L35.4 36.6L32 49L28.6 36.6L17 40L25.4 31L17 22L28.6 25.4L32 13Z"
        fill="url(#dm-gold)"
      />
      {/* Inner faceted gem */}
      <path d="M32 23.5L35 31L32 38.5L29 31L32 23.5Z" fill="#FFFDF5" fillOpacity="0.85" />
      {/* Subtle pine holly accent dots at corners */}
      <circle cx="15" cy="15" r="1.6" fill="#F6DC9C" fillOpacity="0.85" />
      <circle cx="49" cy="15" r="1.6" fill="#F6DC9C" fillOpacity="0.85" />
      <circle cx="15" cy="49" r="1.6" fill="#F6DC9C" fillOpacity="0.85" />
      <circle cx="49" cy="49" r="1.6" fill="#F6DC9C" fillOpacity="0.85" />
    </svg>
  );
}

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  if (size === "sm") {
    return (
      <span className="inline-flex items-center gap-2.5 select-none group">
        <BrandCrest className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-105" />
        <span className="flex flex-col leading-none text-left">
          <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.24em] text-gold-300">
            DIGITAR MERCATO
          </span>
          <span className="font-display text-lg sm:text-xl text-cream-50 tracking-tight mt-0.5 flex items-baseline gap-1">
            <span>Game</span>
            <span className="text-gold-300">Zone</span>
          </span>
        </span>
      </span>
    );
  }

  if (size === "lg") {
    return (
      <span className="inline-flex flex-col items-center leading-none select-none">
        <BrandCrest className="w-16 h-16 mb-3 drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)]" />
        <span className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.28em] text-gold-300">
          <span className="w-6 h-px bg-gold-400/60" />
          DIGITAR MERCATO
          <span className="w-6 h-px bg-gold-400/60" />
        </span>
        <span className="font-display text-4xl sm:text-6xl text-cream-50 mt-1.5 tracking-tight drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
          Game <span className="text-gold-300">Zone</span>
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <BrandCrest className="w-12 h-12 shrink-0 drop-shadow-lg" />
      <span className="flex flex-col leading-none text-left">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-gold-300">
          DIGITAR MERCATO
        </span>
        <span className="font-display text-2xl sm:text-3xl text-cream-50 tracking-tight mt-0.5">
          Game <span className="text-gold-300">Zone</span>
        </span>
      </span>
    </span>
  );
}

export function Header({ right }: { right?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07231B]/90 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 px-4 sm:px-8 py-2.5 max-w-[1360px] mx-auto w-full">
        <Link href="/" aria-label={BRAND.name} className="shrink-0">
          <Logo size="sm" />
        </Link>
        <nav className="flex items-center justify-end gap-1.5 sm:gap-2 flex-wrap">{right}</nav>
      </div>
    </header>
  );
}

export function Stage({
  theme = "pine",
  children,
  className = "",
}: {
  theme?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`stage theme-${theme} ${className}`}>{children}</div>;
}

export const OPTION_STYLE = [
  { bg: "bg-cran-600", ring: "ring-cran-500", sym: "🎄", text: "text-white" },
  { bg: "bg-pine-600", ring: "ring-pine-600", sym: "🎁", text: "text-white" },
  { bg: "bg-cran-500", ring: "ring-white", sym: "⭐", text: "text-white" },
  { bg: "bg-pine-700", ring: "ring-pine-600", sym: "🔔", text: "text-white" },
];
