import type { Metadata } from "next";
import { BlurText } from "@/components/BlurText";
import { Reveal } from "@/components/Reveal";
import { portfolio } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Portfolio examples and case-study style cards for Velyx Digital web design, SEO, and GMB projects.",
};

export default function PortfolioPage() {
  return (
    <main className="px-4 pb-20 pt-32 sm:px-6 lg:px-10">
      <section className="mx-auto max-w-7xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#a78b71]">Work examples</p>
        <BlurText
          as="h1"
          text="Portfolio layouts made to attract serious clients."
          highlight={["serious"]}
          className="mt-4 max-w-4xl font-serif text-[clamp(2.5rem,7vw,5.5rem)] font-bold italic leading-[1.02] tracking-tight text-white"
        />
        <p className="mt-6 max-w-3xl text-lg font-light leading-8 text-neutral-400">
          Replace these sample cards with real client projects, images, and results when you open the code in VS Code.
          Images are grayscale by default and transition to full color on hover — an editorial touch.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.08}>
              <article className="glass group transition-lux overflow-hidden rounded-[32px] hover:border-[#a78b71]/40 hover:shadow-[0_0_60px_rgba(167,139,113,0.3)]">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={item.image} alt={item.title} className="transition-lux h-full w-full object-cover grayscale duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                </div>
                <div className="p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a78b71]">{item.category}</p>
                  <h2 className="mt-3 font-serif text-2xl font-bold italic text-white">{item.title}</h2>
                  <p className="mt-3 text-lg font-semibold text-[#c9b8a0]">{item.result}</p>
                  <details className="glass mt-5 rounded-2xl p-4">
                    <summary className="cursor-pointer list-none text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8d5b7]">Open project details +</summary>
                    <p className="mt-3 text-sm leading-6 text-neutral-400">Sample case-study section for goals, strategy, deliverables, timeline, and performance results.</p>
                  </details>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
