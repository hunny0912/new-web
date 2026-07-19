import Link from "next/link";
import { BlurText } from "@/components/BlurText";
import { FlowingMenu } from "@/components/FlowingMenu";
import { Hero3D } from "@/components/Hero3D";
import { MetricCharts } from "@/components/MetricCharts";
import { Reveal } from "@/components/Reveal";
import { flowingMenuItems, images, portfolio, services } from "@/lib/site-data";

export default function HomePage() {
  return (
    <main>
      <Hero3D />

      {/* Why section */}
      <section className="px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <div className="glass group overflow-hidden rounded-[40px] p-3">
              <img
                src={images.team}
                alt="Digital agency team building websites and marketing strategies"
                className="transition-lux h-full min-h-[360px] w-full rounded-[32px] object-cover grayscale duration-700 group-hover:grayscale-0"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#a78b71]">Why Velyx Digital</p>
            <BlurText
              as="h2"
              text="Premium websites with ranking strategy built in."
              highlight={["Premium", "ranking"]}
              className="mt-4 font-serif text-4xl font-bold italic tracking-tight text-white sm:text-6xl"
            />
            <p className="mt-6 text-lg font-light leading-8 text-neutral-400">
              We combine React, Next.js, UI/UX thinking, Node.js APIs, responsive design, SEO structure, and GMB
              optimization into one powerful digital presence.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {["Ultra-responsive layouts", "SEO-ready pages", "Openable service details", "Vercel hosting ready"].map((item) => (
                <div key={item} className="glass transition-lux rounded-3xl p-5 font-semibold text-white hover:border-[#a78b71]/40">
                  <span className="mr-2 text-[#a78b71]">✓</span>{item}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FlowingMenu tapping area */}
      <section className="px-4 py-16 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-8 text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#a78b71]">Tap to explore</p>
              <BlurText
                as="h2"
                text="Choose your growth lane."
                highlight={["growth"]}
                className="mt-3 font-serif text-4xl font-bold italic tracking-tight text-white sm:text-6xl"
              />
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-neutral-500">
                Hover or tap any lane below — a flowing marquee reveals the service with live imagery. Each lane opens
                the full detail page for that service.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass h-[420px] overflow-hidden rounded-[40px] sm:h-[520px]">
              <FlowingMenu items={flowingMenuItems} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#c9b8a0]">Core services</p>
              <BlurText
                as="h2"
                text="Everything your online brand needs."
                highlight={["Everything"]}
                className="mt-3 font-serif text-4xl font-bold italic tracking-tight text-white sm:text-5xl"
              />
            </div>
            <Link href="/services" className="transition-lux rounded-full border border-[#a78b71]/40 px-6 py-3 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8d5b7] hover:bg-[#a78b71]/10">
              View all details
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.slice(0, 6).map((service, i) => (
              <Reveal key={service.title} delay={(i % 3) * 0.08}>
                <details className="glass group transition-lux rounded-[24px] p-6 open:border-[#a78b71]/40 open:bg-white/[.05]">
                  <summary className="cursor-pointer list-none">
                    <span className="transition-lux grid h-12 w-12 place-items-center rounded-xl bg-[#a78b71]/10 text-2xl text-[#c9b8a0] group-hover:scale-110">{service.icon}</span>
                    <h3 className="mt-5 text-xl font-bold text-white">{service.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-neutral-400">{service.summary}</p>
                    <span className="mt-5 inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#a78b71] group-open:hidden">Open details +</span>
                    <span className="mt-5 hidden text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8d5b7] group-open:inline-block">Close details −</span>
                  </summary>
                  <ul className="mt-5 grid gap-3 border-t border-white/10 pt-5 text-sm leading-6 text-neutral-300">
                    {service.details.map((detail) => <li key={detail}>• {detail}</li>)}
                  </ul>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <MetricCharts />

      {/* Portfolio preview */}
      <section className="px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="glass gold-glow rounded-[48px] p-6 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#a78b71]">Recent style</p>
                  <BlurText
                    as="h2"
                    text="Realistic visuals, clear results, editorial presentation."
                    highlight={["results,"]}
                    className="mt-3 font-serif text-4xl font-bold italic tracking-tight text-white sm:text-5xl"
                  />
                  <p className="mt-5 font-light text-neutral-400">
                    Use these portfolio cards as placeholders and replace them with your real client work in VS Code anytime.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {portfolio.map((item) => (
                    <article key={item.title} className="glass group overflow-hidden rounded-[28px]">
                      <img src={item.image} alt={item.title} className="transition-lux h-36 w-full object-cover grayscale duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                      <div className="p-4">
                        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#a78b71]">{item.category}</p>
                        <h3 className="mt-2 font-serif text-lg font-bold italic text-white">{item.title}</h3>
                        <p className="mt-2 text-sm text-[#c9b8a0]">{item.result}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
