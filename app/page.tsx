import Link from "next/link";
import { RiKey2Line, RiTv2Line, RiEdit2Line } from "@remixicon/react";
import { Header, Stage } from "@/components/ui";
import { NetflixGameRow } from "@/components/NetflixGameRow";
import { BRAND } from "@/lib/brand";

const STEPS = [
  {
    icon: RiKey2Line,
    step: "01",
    title: "Activate Etsy Order",
    desc: "Enter your Etsy order number once to unlock all 9 games & 17 packs.",
  },
  {
    icon: RiEdit2Line,
    step: "02",
    title: "Pick or Customize",
    desc: "Play any ready pack right away or edit questions with 1 click.",
  },
  {
    icon: RiTv2Line,
    step: "03",
    title: "Play Live on TV",
    desc: "Display on TV or Zoom — guests scan the QR code from their phone.",
  },
];

export default function Home() {
  return (
    <Stage theme="pine">
      {/* Ultra-Clean Netflix-Inspired Single Top Bar */}
      <Header
        right={
          <>
            <Link
              href="/"
              className="hidden md:inline-flex px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white/12 text-white"
            >
              Games
            </Link>
            <Link
              href="/demo"
              className="px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-cream-100/80 hover:text-white hover:bg-white/10 transition whitespace-nowrap"
            >
              Demo
            </Link>
            <Link
              href="/join"
              className="px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-cream-100/80 hover:text-white hover:bg-white/10 transition whitespace-nowrap"
            >
              Join
            </Link>
            <Link
              href="/redeem"
              className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-cream-100/80 hover:text-white hover:bg-white/10 transition whitespace-nowrap"
            >
              Activate
            </Link>
            <Link
              href="/dashboard"
              className="btn btn-gold text-xs sm:text-sm !px-3.5 sm:!px-4 !py-1.5 shadow-sm whitespace-nowrap"
            >
              Studio
            </Link>
          </>
        }
      />

      {/* Netflix-Style Expanding Poster Row Hero */}
      <NetflixGameRow />

      {/* Compact 3-Step Strip + Footer */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-8 pb-16">
        <div className="grid md:grid-cols-3 gap-4">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-cran-600/90 text-white grid place-items-center shrink-0">
                  <Icon className="size-5" />
                </div>
                <div>
                  <h3 className="font-serif text-base text-cream-50 font-bold">{s.title}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-cream-200/70 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <footer className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-cream-200/55">
          <span>© {new Date().getFullYear()} {BRAND.name} · 9 Live Christmas Games</span>
          <a className="underline hover:text-gold-300 transition" href={BRAND.etsyShop} target="_blank" rel="noreferrer">
            {BRAND.shop} on Etsy
          </a>
        </footer>
      </section>
    </Stage>
  );
}
