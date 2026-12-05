import Link from "next/link";
import Image from "next/image";
import {
  RiGift2Line, RiLinkM, RiForbid2Line, RiListCheck3, RiQuestionAnswerLine, RiEyeOffLine, RiCalendarEventLine,
  RiShoppingBag3Line, RiPlayCircleLine, RiKey2Line,
} from "@remixicon/react";
import { SantaFooter, SantaHeader } from "./_ui";
import { BRAND } from "@/lib/brand";

const STEPS = [
  { n: "1", title: "Add your people", text: "Type the names, set the date and the budget. Add “don't pair” rules for couples or roommates." },
  { n: "2", title: "Draw in one click", text: "Everyone gets a private link. Send it by WhatsApp, text or email. Nobody needs an app or an account." },
  { n: "3", title: "Unwrap your name", text: "Each person taps their link, unwraps a present and finds out who they're buying for, plus that person's wish list." },
];

const FEATURES = [
  { icon: RiForbid2Line, title: "Don't-pair rules", text: "Partners, siblings, last year's match: keep them apart in both directions." },
  { icon: RiEyeOffLine, title: "Truly secret", text: "Even the organizer can't see who drew whom, so you can join your own draw." },
  { icon: RiListCheck3, title: "Wish lists", text: "Everyone adds a few ideas, sizes, likes and no-gos. Their Santa sees it live." },
  { icon: RiQuestionAnswerLine, title: "Ask anonymously", text: "“What's your coffee order?” Santas can ask questions without giving themselves away." },
  { icon: RiLinkM, title: "One link per person", text: "See who has opened their link and who still needs a nudge." },
  { icon: RiCalendarEventLine, title: "Reveal day", text: "After the exchange date, everyone can see who their Secret Santa was." },
];

export default function SantaHome() {
  return (
    <>
      <SantaHeader
        right={
          <>
            <Link href="/santa/groups" className="s-btn s-btn-paper s-btn-sm">My groups</Link>
            <Link href="/santa/activate" className="s-btn s-btn-green s-btn-sm hidden sm:inline-flex"><RiKey2Line className="size-4" />Activate order</Link>
          </>
        }
      />

      <main>
        {/* hero */}
        <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-10 grid lg:grid-cols-[1.05fr_1fr] gap-8 items-center">
          <div className="text-center lg:text-left">
            <span className="chip chip-kraft"><RiGift2Line className="size-3.5" /> Online name draw · Wish lists · Anonymous Q&amp;A</span>
            <h1 className="f-display font-black text-[44px] leading-[1.02] sm:text-6xl lg:text-[68px] mt-4 text-[var(--ink)]">
              Secret Santa,<br />
              <span className="text-[var(--red)]">wrapped</span> &amp; <span className="text-[var(--green)]">ready.</span>
            </h1>
            <p className="mt-5 text-[17px] sm:text-lg text-[var(--muted)] max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Draw names in a minute. Everyone gets a private link, unwraps their match and sees a wish list. No folded paper, no peeking, no
              “I got myself”.
            </p>
            <div className="mt-7 flex flex-wrap gap-3 justify-center lg:justify-start">
              <Link href="/santa/new?demo=1" className="s-btn s-btn-red text-base px-7 py-3.5"><RiPlayCircleLine className="size-5" />Try it free</Link>
              <a href={BRAND.santaEtsy} target="_blank" rel="noreferrer" className="s-btn s-btn-paper text-base px-6 py-3.5">
                <RiShoppingBag3Line className="size-5 text-[#F1641E]" />Get it on Etsy
              </a>
            </div>
            <p className="mt-3 text-[13px] text-[var(--muted)]">Free demo for up to 8 people · Full version up to 60 people, unlimited groups</p>
          </div>
          <div className="relative">
            <div className="absolute inset-x-6 bottom-4 h-10 rounded-[50%] bg-[rgba(80,45,15,.18)] blur-xl" />
            <Image src="/santa/gifts.webp" alt="A pile of wrapped Christmas presents with kraft paper tags" width={1100} height={725} priority className="relative w-full h-auto float-slow" />
          </div>
        </section>

        {/* steps */}
        <section className="wrap-green text-white py-16 mt-4">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="f-display font-black text-4xl sm:text-5xl text-center">How it works</h2>
            <div className="mt-10 grid md:grid-cols-3 gap-6">
              {STEPS.map((s) => (
                <div key={s.n} className="relative">
                  <div className="relative">
                    <Image src="/santa/tag.webp" alt="" width={900} height={549} className="w-full h-auto drop-shadow-xl" />
                    <div className="absolute inset-0 flex flex-col justify-center pl-[35%] pr-[12%] pt-[8%] text-[var(--ink)]">
                      <span className="f-hand text-[var(--red)] text-3xl leading-none">Step {s.n}</span>
                      <span className="f-display font-extrabold text-lg lg:text-xl leading-tight mt-1">{s.title}</span>
                    </div>
                  </div>
                  <p className="mt-3 text-[15.5px] text-white/85 leading-relaxed px-2">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* features */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <h2 className="f-display font-black text-4xl sm:text-5xl text-center">Everything a gift exchange needs</h2>
          <p className="text-center text-[var(--muted)] mt-3 max-w-2xl mx-auto">Made for families, friend groups, offices and remote teams.</p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              const wraps = ["wrap-red", "wrap-green", "kraft"];
              return (
                <div key={f.title} className="s-card p-6 flex gap-4">
                  <div className={`${wraps[i % 3]} w-12 h-12 rounded-xl shrink-0 grid place-items-center text-white relative overflow-hidden`}>
                    <Icon className="size-6 relative drop-shadow" />
                  </div>
                  <div>
                    <h3 className="f-display font-extrabold text-xl">{f.title}</h3>
                    <p className="text-[15px] text-[var(--muted)] mt-1 leading-relaxed">{f.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* cta */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-6">
          <div className="relative s-card-kraft kraft p-8 sm:p-12 text-center overflow-hidden">
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 bg-[var(--red)] opacity-90" />
            <div className="relative bg-[#fffdf8] rounded-2xl px-6 py-8 max-w-xl mx-auto shadow-lg">
              <p className="f-hand text-3xl text-[var(--red)]">To: your whole group</p>
              <h2 className="f-display font-black text-3xl sm:text-4xl mt-1">Draw names tonight</h2>
              <p className="text-[var(--muted)] mt-2">Try the full flow free with up to 8 people, then activate your Etsy order for the real thing.</p>
              <div className="mt-6 flex flex-wrap gap-3 justify-center">
                <Link href="/santa/new?demo=1" className="s-btn s-btn-red">Start a free demo</Link>
                <Link href="/santa/activate" className="s-btn s-btn-paper">I have an order</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SantaFooter />
    </>
  );
}
