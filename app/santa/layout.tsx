import type { Metadata } from "next";
import { Fraunces, Caveat } from "next/font/google";
import "./santa.css";

const display = Fraunces({ subsets: ["latin"], weight: ["600", "700", "800", "900"], variable: "--font-santa-display", display: "swap" });
const hand = Caveat({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-santa-hand", display: "swap" });

export const metadata: Metadata = {
  title: "Secret Santa Generator · Draw names online, wish lists & anonymous questions",
  description:
    "Draw Secret Santa names online in a minute. Private links for everyone, don't-pair rules, wish lists and anonymous questions. No app, no sign-up for guests.",
};

export default function SantaLayout({ children }: { children: React.ReactNode }) {
  return <div className={`santa ${display.variable} ${hand.variable}`}>{children}</div>;
}
