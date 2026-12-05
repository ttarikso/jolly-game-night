import Link from "next/link";
import {
  RiSparkling2Fill,
  RiKey2Line,
  RiSmartphoneLine,
  RiTv2Line,
  RiEdit2Line,
  RiPlayCircleLine,
  RiShoppingBag3Line,
} from "@remixicon/react";
import { Header, Logo, Stage } from "@/components/ui";
import { HomeShowcase } from "@/components/HomeShowcase";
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
    desc: "Choose from 17 ready Christmas packs or customize questions in seconds.",
  },
  {
    icon: RiTv2Line,
    step: "03",
    title: "Play Live on TV",
    desc: "Show on TV or Zoom. Guests scan the QR code and play from their phone.",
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

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-24">
        {/* Clean Focused Hero — Only ONE Buy on Etsy button */}
        <section className="relative text-center pt-12 pb-6">
          <div className="mb-5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/8 border border-gold-400/30 px-4 py-1.5 text-xs font-bold text-gold-300 backdrop-blur-sm shadow-sm">
              <RiSparkling2Fill className="size-3.5 text-gold-400" />
              9 Interactive Games · 17 Ready Packs · Up to 100+ Players
            </span>
          </div>

          <Logo size="lg" />

          <p className="mt-4 text-base sm:text-xl text-cream-100/85 max-w-xl mx-auto font-normal leading-relaxed">
            {BRAND.tagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={BRAND.etsy}
              target="_blank"
              rel="noreferrer"
              style={{ backgroundColor: "#F1641E", color: "#FFFFFF" }}
              className="btn text-base font-extrabold px-8 py-3.5 shadow-[0_10px_30px_rgba(241,100,30,0.35)] hover:brightness-110 border border-white/25"
            >
              <RiShoppingBag3Line className="size-5" /> Buy on Etsy
            </a>
            <Link
              href="/demo"
              className="btn btn-ghost text-base px-7 py-3.5 backdrop-blur-sm"
            >
              <RiPlayCircleLine className="size-5 text-gold-300" /> Try Live Demo
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs sm:text-sm text-cream-200/75">
            <Link href="/redeem" className="inline-flex items-center gap-1.5 hover:text-gold-300 transition underline underline-offset-4 decoration-white/25">
              <RiKey2Line className="size-3.5" /> Already purchased? Activate Order
            </Link>
            <span className="text-white/25">•</span>
            <Link href="/join" className="inline-flex items-center gap-1.5 hover:text-gold-300 transition underline underline-offset-4 decoration-white/25">
              <RiSmartphoneLine className="size-3.5" /> Joining a party? Enter Room PIN
            </Link>
          </div>
        </section>

        {/* Interactive 9-Game Tab Bar Showcase */}
        <HomeShowcase />

        {/* 3 Clean Steps */}
        <section className="mt-16">
          <div className="text-center mb-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-gold-300">
              Zero App Downloads · Works on Any TV, Laptop or Zoom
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

        <footer className="mt-20 pt-8 border-t border-white/10 text-center text-xs text-cream-200/60">
          © {new Date().getFullYear()} {BRAND.name} · Powered by{" "}
          <a className="underline hover:text-gold-300 transition" href={BRAND.etsyShop} target="_blank" rel="noreferrer">
            {BRAND.shop}
          </a>
        </footer>
      </main>
    </Stage>
  );
}
