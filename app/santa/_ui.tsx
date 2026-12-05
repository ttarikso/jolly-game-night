import Link from "next/link";

export function SantaLogo({ small = false }: { small?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className={`relative inline-block wrap-red rounded-md ${small ? "w-7 h-7" : "w-9 h-9"} shadow-sm`}>
        <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1.5 bg-[#c9962e]" />
        <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1.5 bg-[#c9962e]" />
      </span>
      <span className={`f-display font-black ${small ? "text-xl" : "text-2xl"} text-[var(--red)] leading-none`}>
        Secret Santa<span className="text-[var(--green)]">.</span>
      </span>
    </span>
  );
}

export function SantaHeader({ right }: { right?: React.ReactNode }) {
  return (
    <header className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
      <Link href="/santa" aria-label="Secret Santa home"><SantaLogo small /></Link>
      <nav className="flex items-center gap-2 flex-wrap justify-end">{right}</nav>
    </header>
  );
}

export function SantaFooter() {
  return (
    <footer className="max-w-6xl mx-auto px-6 py-12 text-center text-[13px] text-[var(--muted)]">
      <div className="twine max-w-xs mx-auto mb-5" />
      Made with care by <a className="underline" href="https://digitarmercato.etsy.com" target="_blank" rel="noreferrer">DigitarMercato</a> ·
      Also try <Link href="/" className="underline">Jolly Game Night</Link>
    </footer>
  );
}

export function ErrorNote({ msg }: { msg: string }) {
  if (!msg) return null;
  return (
    <div role="alert" className="rounded-2xl border border-[rgba(179,32,42,.3)] bg-[rgba(179,32,42,.07)] px-4 py-3 text-[14.5px] font-semibold text-[var(--red-d)]">
      {msg}
    </div>
  );
}
