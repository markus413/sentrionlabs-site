// / — sentrionlabs.io home (v1.2). Promoted from /preview/ at launch.
// Quieter, company-page voice. Two offerings up front: Sentinel OC
// (private beta) and Apogee (free public explorer). Founder bio + PGP
// stay hidden until the copy/keys are ready.

import Globe from "../components/Globe";

export const metadata = {
  title: "Sentrion Labs",
  description:
    "Sentrion Labs builds privacy-first software for people who need deep " +
    "research and the protections to secure it.",
};

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative hero-bg bg-grid border-b border-white/[0.06] overflow-hidden">
        <div className="pointer-events-none hidden md:block absolute right-[-2%] top-1/2 -translate-y-1/2 w-[560px] h-[560px] lg:w-[640px] lg:h-[640px] opacity-95">
          <Globe />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-32 md:py-40">
          <div className="inline-flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-sky-400/60" />
            <span className="text-xs tracking-[0.4em] text-sky-400 font-bold">
              SENTRION · LABS
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-[1.1] max-w-3xl tracking-tight">
            Software for people who need{" "}
            <span className="text-sky-400">deep research</span>{" "}
            and the protections to secure it.
          </h1>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="https://apogee.sentrionlabs.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-xs tracking-widest font-bold rounded bg-sky-400 text-[#06090f] hover:bg-sky-300 transition-colors"
            >
              → LAUNCH APOGEE
            </a>
            <a
              href="https://sentineloc.io/beta/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 text-xs tracking-widest font-bold rounded border border-white/15 text-slate-200 hover:bg-white/5 hover:border-sky-400/40 transition-colors"
            >
              → SENTINEL OC · PRIVATE BETA
            </a>
          </div>
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section className="border-b border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-6 py-24">
          <div className="text-xs tracking-[0.4em] text-sky-400 mb-3 font-bold">
            WHAT WE BUILD
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Apogee */}
            <div className="card-accent border border-white/[0.08] rounded bg-white/[0.02] flex flex-col overflow-hidden">
              <img
                src="/apogee-earth.jpg"
                alt="Apogee — Earth and satellites explorer"
                className="w-full h-44 object-cover border-b border-white/[0.06]"
              />
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-3 flex-wrap">
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    Apogee
                  </h2>
                  <span className="text-[10px] tracking-[0.2em] font-bold text-sky-300 border border-sky-500/40 rounded px-2 py-0.5">
                    FREE · OPEN TO ALL
                  </span>
                </div>
                <p className="text-slate-300 font-sans leading-relaxed mb-6 flex-1">
                  A free, browser-based explorer of Earth and the solar system.
                  Watch live satellites orbit, fly out to the planets, their
                  moons and rings, and drift through a sky of real stars and
                  constellations. No account, no cost — a small showcase of the
                  kind of work we love.
                </p>
                <a
                  href="https://apogee.sentrionlabs.io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm tracking-widest font-bold text-sky-400 hover:text-sky-300 transition-colors"
                >
                  [ → Launch Apogee ]
                </a>
              </div>
            </div>

            {/* Sentinel OC */}
            <div className="card-accent border border-white/[0.08] rounded bg-white/[0.02] flex flex-col overflow-hidden">
              <img
                src="/product-investigation.jpg"
                alt="Sentinel OC investigation workspace"
                className="w-full h-44 object-cover border-b border-white/[0.06]"
              />
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-3 flex-wrap">
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    Sentinel OC
                  </h2>
                  <span className="text-[10px] tracking-[0.2em] font-bold text-amber-300 border border-amber-500/40 rounded px-2 py-0.5">
                    PRIVATE BETA
                  </span>
                </div>
                <p className="text-slate-300 font-sans leading-relaxed mb-6 flex-1">
                  An OSINT investigation workspace for journalists, analysts,
                  and researchers. Track entities, run transforms, and build
                  cases that hold up — then export defensible reports. Security
                  is the foundation, not a feature.
                </p>
                <a
                  href="https://sentineloc.io/beta/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm tracking-widest font-bold text-sky-400 hover:text-sky-300 transition-colors"
                >
                  [ → Learn More ]
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="border-b border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-6 py-24">
          <div className="text-xs tracking-[0.4em] text-sky-400 mb-3 font-bold">
            ABOUT
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 tracking-tight">
            Sentrion Labs was founded in 2026.
          </h2>
          <p className="text-slate-300 font-sans leading-relaxed max-w-3xl">
            Privately held. Self funded. Made in the USA.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="border-b border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-6 py-24">
          <div className="text-xs tracking-[0.4em] text-sky-400 mb-3 font-bold">
            CONTACT
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 tracking-tight">
            Reach us directly.
          </h2>
          <div className="space-y-3 text-slate-300 font-sans leading-relaxed">
            <p>
              <span className="text-slate-500">Email: </span>
              <a href="mailto:sentrionlabs@pm.me" className="text-sky-400 hover:underline">
                sentrionlabs@pm.me
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
