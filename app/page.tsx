"use client";
import Link from "next/link";
import { RiKey2Line, RiTv2Line, RiEdit2Line } from "@remixicon/react";
import { Header, Stage } from "@/components/ui";
import { NetflixGameRow } from "@/components/NetflixGameRow";
import { BRAND } from "@/lib/brand";
import { t, useLang } from "@/lib/i18n";

export default function Home() {
  const [lang] = useLang();
  const tr = t(lang);

  const steps = [
    { icon: RiKey2Line, title: tr.step1Title, desc: tr.step1Desc },
    { icon: RiEdit2Line, title: tr.step2Title, desc: tr.step2Desc },
    { icon: RiTv2Line, title: tr.step3Title, desc: tr.step3Desc },
  ];

  return (
    <Stage theme="pine">
      <Header
        right={
          <>
            <Link
              href="/"
              className="hidden md:inline-flex px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white/12 text-white whitespace-nowrap"
            >
              {tr.navGames}
            </Link>
            <Link
              href="/demo"
              className="px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-cream-100/80 hover:text-white hover:bg-white/10 transition whitespace-nowrap"
            >
              {tr.navDemo}
            </Link>
            <Link
              href="/join"
              className="px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-cream-100/80 hover:text-white hover:bg-white/10 transition whitespace-nowrap"
            >
              {tr.navJoin}
            </Link>
            <Link
              href="/redeem"
              className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-cream-100/80 hover:text-white hover:bg-white/10 transition whitespace-nowrap"
            >
              {tr.navActivate}
            </Link>
            <Link
              href="/dashboard"
              className="btn btn-gold text-xs sm:text-sm !px-3.5 sm:!px-4 !py-1.5 shadow-sm whitespace-nowrap"
            >
              {tr.navStudio}
            </Link>
          </>
        }
      />

      <NetflixGameRow />

      <section className="max-w-[1360px] mx-auto px-4 sm:px-8 pb-16">
        <div className="grid md:grid-cols-3 gap-4">
          {steps.map((s) => {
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
          <span>© {new Date().getFullYear()} {BRAND.name} · {tr.footerGames}</span>
          <a className="underline hover:text-gold-300 transition" href={BRAND.etsyShop} target="_blank" rel="noreferrer">
            {BRAND.shop} on Etsy
          </a>
        </footer>
      </section>
    </Stage>
  );
}
