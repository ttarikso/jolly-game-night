import Link from "next/link";
import { BRAND } from "@/lib/brand";

function StarEmblem({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#dm-bg)" stroke="#F0C96E" strokeWidth="1.5" />
      <path
        d="M20 7.5L22.6 15.2L30.5 15.6L24.3 20.5L26.4 28.2L20 23.7L13.6 28.2L15.7 20.5L9.5 15.6L17.4 15.2L20 7.5Z"
        fill="#F6DC9C"
      />
      <circle cx="20" cy="20" r="2.2" fill="#B5283B" />
      <defs>
        <linearGradient id="dm-bg" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C8283B" />
          <stop offset="1" stopColor="#7A1322" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  if (size === "sm") {
    return (
      <span className="inline-flex items-center gap-2.5 select-none group">
        <StarEmblem className="w-9 h-9 shrink-0 shadow-md transition-transform group-hover:scale-105" />
        <span className="flex flex-col leading-none text-left">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-gold-300">
            {BRAND.shortName}
          </span>
          <span className="font-display text-lg sm:text-xl text-cream-50 tracking-tight mt-0.5">
            {BRAND.subName}
          </span>
        </span>
      </span>
    );
  }

  if (size === "lg") {
    return (
      <span className="inline-flex flex-col items-center leading-none select-none">
        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-[0.26em] text-gold-300">
          <span className="w-6 h-px bg-gold-400/60" />
          {BRAND.shortName}
          <span className="w-6 h-px bg-gold-400/60" />
        </span>
        <span className="font-display text-4xl sm:text-6xl md:text-7xl text-cream-50 mt-2 tracking-tight drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
          Christmas <span className="text-gold-300">Game Zone</span>
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <StarEmblem className="w-11 h-11 shrink-0 shadow-lg" />
      <span className="flex flex-col leading-none text-left">
        <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold-300">
          {BRAND.shortName}
        </span>
        <span className="font-display text-2xl sm:text-3xl text-cream-50 tracking-tight mt-0.5">
          {BRAND.subName}
        </span>
      </span>
    </span>
  );
}

export function Header({ right }: { right?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07231B]/80 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 max-w-6xl mx-auto w-full">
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
