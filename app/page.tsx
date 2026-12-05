import Link from "next/link";
import {
  RiKey2Line,
  RiSmartphoneLine,
  RiTv2Line,
  RiEdit2Line,
} from "@remixicon/react";
import { Header, Stage } from "@/components/ui";
import { FluidHero } from "@/components/FluidHero";
import { BRAND } from "@/lib/brand";

const STEPS = [
  {
    icon: RiKey2Line,
    step: "01",
    title: "Activate Order",
    desc: "Enter your Etsy order number once to unlock your private Game Studio instantly.",
  },
  {
    icon: RiEdit2Line,
    step: "02",
    title: "Pick Any of 9 Games",
    desc: "Choose from 17 ready Christmas packs or customize your own questions in seconds.",
  },
  {
    icon: RiTv2Line,
    step: "03",
    title: "Play Live on TV",
    desc: "Put the game on your TV or Zoom. Guests scan the QR code and play from their phone.",
  },
];

export default function Home() {
  return (
    <Stage theme="pine">
      <Header
        right={
          <>
            <Link
              href="/demo"
              className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-cream-100/85 hover:text-white hover:bg-white/10 transition"
            >
              Live Demo
            </Link>
            <Link
              href="/join"
              className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-cream-100/85 hover:text-white hover:bg-white/10 transition"
            >
              Join PIN
            </Link>
            <Link
              href="/redeem"
              className="hidden sm:inline-flex px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-cream-100/85 hover:text-white hover:bg-white/10 transition"
            >
              Activate
            </Link>
            <Link
              href="/dashboard"
              className="btn btn-gold text-xs sm:text-sm !px-4 !py-2 shadow-sm"
            >
              My Studio
            </Link>
          </>
        }
      />

      {/* Full-bleed Auto-Flowing + Clickable 9-Game Fluid Hero */}
      <FluidHero />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        {/* Quick action strip for buyers & players */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-cream-200/80">
          <span>✨ 9 Interactive Games · 17 Ready Packs · Up to 100+ Players · Zero App Downloads</span>
          <span className="hidden sm:inline text-white/25">|</span>
          <Link href="/redeem" className="inline-flex items-center gap-1.5 text-gold-300 hover:text-white transition font-semibold">
            <RiKey2Line className="size-3.5" /> Already purchased? Activate Order →
          </Link>
          <Link href="/join" className="inline-flex items-center gap-1.5 text-cream-100 hover:text-gold-300 transition font-semibold">
            <RiSmartphoneLine className="size-3.5" /> Have a PIN? Join Game →
          </Link>
        </div>

        {/* 3 Clean Steps */}
        <section className="mt-14">
          <div className="text-center mb-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold-300">
              Works on Any TV, Laptop, Tablet or Zoom
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-cream-50 mt-2">
              Ready to Play in 60 Seconds
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {STEPS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className="rounded-3xl bg-white/[0.06] border border-white/12 p-6 backdrop-blur-md transition hover:border-gold-400/40"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cran-500 to-cran-700 text-white grid place-items-center shadow-md border border-white/15">
                      <Icon className="size-5" />
                    </div>
                    <span className="font-block text-2xl text-gold-400/35">{s.step}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl text-cream-50">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-cream-100/75 leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        <footer className="mt-16 pt-8 border-t border-white/10 text-center text-xs text-cream-200/60">
          © {new Date().getFullYear()} {BRAND.name} · Powered by{" "}
          <a className="underline hover:text-gold-300 transition" href={BRAND.etsyShop} target="_blank" rel="noreferrer">
            {BRAND.shop}
          </a>
        </footer>
      </main>
    </Stage>
  );
}
