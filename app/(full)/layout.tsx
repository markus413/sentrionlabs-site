// Layout for the full marketing site (preview + about/canary/contact/products).
// Coming-soon root uses the bare app/layout.tsx instead.

import Link from "next/link";

export default function FullLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}

function SiteHeader() {
  return (
    <header className="border-b border-white/[0.06] bg-[#06090f]/95 sticky top-0 z-40 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 py-[10px] flex items-center gap-8">
        <Link href="/" className="flex items-center group">
          <img src="/sentrion-logo.jpg" alt="Sentrion Labs" className="h-[120px] w-auto" />
        </Link>
        <nav className="flex items-center gap-5 text-xs tracking-widest text-slate-400">
          <a
            href="https://apogee.sentrionlabs.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl text-sky-400 hover:text-sky-300 transition-colors"
          >
            APOGEE ↗
          </a>
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 text-xs">
        <div>
          <div className="tracking-[0.3em] font-bold text-white mb-3">
            SENTRION<span className="text-sky-400">·</span>LABS
          </div>
          <p className="text-slate-500 leading-relaxed">
            Privacy-first software. Trademark filed 2026.
          </p>
        </div>
      </div>
    </footer>
  );
}
