import Link from "next/link";
import { BRAND } from "@/lib/brand";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  if (size === "sm") {
    return (
      <span className="inline-flex items-center gap-2.5 select-none group">
        <img
          src="/brand-star.png"
          alt="DigitarMercato Star"
          className="w-10 h-10 object-contain shrink-0 drop-shadow-[0_2px_10px_rgba(240,201,110,0.35)] transition-transform duration-300 group-hover:scale-105"
        />
        <span className="flex flex-col leading-none text-left">
          <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.26em] text-gold-300">
            DIGITARMERCATO
          </span>
          <span className="font-serif text-lg sm:text-xl text-cream-50 tracking-[0.04em] mt-0.5 uppercase font-bold">
            GAME ZONE
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center justify-center select-none">
      <img
        src="/brand-logo.png"
        alt={BRAND.name}
        className={
          size === "lg"
            ? "h-36 sm:h-44 w-auto object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
            : "h-24 sm:h-28 w-auto object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.4)]"
        }
      />
    </span>
  );
}

export function Header({ right }: { right?: React.ReactNode }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0A2620]/95 backdrop-blur-md">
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
