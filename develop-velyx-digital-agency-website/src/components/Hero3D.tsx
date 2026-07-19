import Link from "next/link";
import { BlurText } from "@/components/BlurText";
import { brand } from "@/lib/site-data";

export function Hero3D() {
  return (
    <section className="relative isolate flex min-h-screen overflow-hidden px-4 pt-28 sm:px-6 lg:px-10">
      {/* Gold ambient glow */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_18%,rgba(167,139,113,.16),transparent_32%),radial-gradient(circle_at_82%_12%,rgba(201,184,160,.12),transparent_30%),radial-gradient(circle_at_50%_85%,rgba(138,111,87,.16),transparent_38%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,transparent,rgba(10,10,10,.97))]" />

      {/* Neural connection lines */}
      <svg className="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full lg:block" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="10%" stopColor="#c9b8a0" />
            <stop offset="90%" stopColor="#a78b71" />
          </linearGradient>
        </defs>
        <path className="node-line" d="M 180 220 C 420 160, 700 240, 1030 330" stroke="url(#goldLine)" />
        <path className="node-line" d="M 140 640 C 460 720, 760 620, 1060 500" stroke="url(#goldLine)" />
        <path className="node-line-dash" d="M 180 220 C 420 160, 700 240, 1030 330" stroke="#e8d5b7" />
        <path className="node-line-dash" d="M 140 640 C 460 720, 760 620, 1060 500" stroke="#e8d5b7" />
        <circle cx="1030" cy="330" r="6" fill="#e8d5b7" opacity="0.8" />
        <circle cx="1060" cy="500" r="6" fill="#a78b71" opacity="0.8" />
      </svg>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          {/* Live notification pill */}
          <div className="glass inline-flex flex-wrap items-center gap-3 rounded-full px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-green-400">Live</span>
            <span className="text-xs text-white">Accepting new projects — websites, SEO & GMB ranking</span>
          </div>

          <BlurText
            as="h1"
            text="Build a brand that looks premium and ranks first."
            highlight={["premium", "ranks"]}
            className="mt-8 max-w-4xl font-serif text-[clamp(2.5rem,8vw,6rem)] font-bold italic leading-[1.02] tracking-tight text-white"
          />

          <p className="mt-7 max-w-2xl text-lg font-light leading-8 text-neutral-400 sm:text-xl">
            {brand.name} creates all kinds of websites for clients, engineers SEO visibility, and builds Google Business
            Profile ranking systems that turn searchers into loyal customers.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="transition-lux rounded-full bg-white px-8 py-4 text-center text-[12px] font-bold uppercase tracking-[0.2em] text-black hover:bg-[#e8d5b7]"
            >
              Start Your Project
            </Link>
            <Link
              href="/services"
              className="transition-lux rounded-full border border-[#a78b71]/50 px-8 py-4 text-center text-[12px] font-bold uppercase tracking-[0.2em] text-[#e8d5b7] hover:border-[#e8d5b7] hover:bg-[#a78b71]/10"
            >
              Explore Services
            </Link>
          </div>
        </div>

        {/* 3D gold scene */}
        <div className="perspective-hero relative mx-auto aspect-square w-full max-w-[620px]">
          <div className="gold-glow absolute inset-8 rounded-full" />
          <div className="scene-3d absolute inset-0">
            <div className="orb orb-a" />
            <div className="orb orb-b" />
            <div className="orb orb-c" />
            <div className="cube-3d">
              <div className="cube-face cube-front">SEO</div>
              <div className="cube-face cube-back">GMB</div>
              <div className="cube-face cube-right">WEB</div>
              <div className="cube-face cube-left">UI/UX</div>
              <div className="cube-face cube-top">ADS</div>
              <div className="cube-face cube-bottom">CRM</div>
            </div>
            <div className="glass-card card-one">
              <span className="text-[#c9b8a0]">Organic traffic</span>
              <strong>+248%</strong>
              <div className="mini-bars"><i /><i /><i /><i /><i /></div>
            </div>
            <div className="glass-card card-two">
              <span className="text-[#e8d5b7]">Website score</span>
              <strong>98/100</strong>
              <div className="h-2 rounded-full bg-white/10">
                <div className="h-2 w-[92%] rounded-full bg-gradient-to-r from-[#8a6f57] via-[#a78b71] to-[#e8d5b7]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
