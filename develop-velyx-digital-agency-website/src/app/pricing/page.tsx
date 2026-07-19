import type { Metadata } from "next";
import Link from "next/link";
import { BlurText } from "@/components/BlurText";
import { Reveal } from "@/components/Reveal";
import { packages } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Velyx Digital pricing packages for websites, SEO, GMB ranking, and custom digital growth projects.",
};

export default function PricingPage() {
  return (
    <main className="px-4 pb-20 pt-32 sm:px-6 lg:px-10">
      <section className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#c9b8a0]">Flexible packages</p>
          <BlurText
            as="h1"
            text="Choose the right starting point."
            highlight={["right"]}
            className="mx-auto mt-4 max-w-4xl font-serif text-[clamp(2.5rem,7vw,5.5rem)] font-bold italic leading-[1.02] tracking-tight text-white"
          />
          <p className="mx-auto mt-6 max-w-3xl text-lg font-light leading-8 text-neutral-400">
            Final cost depends on pages, features, content, integrations, SEO scope, and timeline.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packages.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08}>
              <article className={`relative rounded-[32px] p-6 backdrop-blur-xl transition-lux ${plan.featured ? "gold-glow border border-[#a78b71]/40 bg-white/[.05]" : "glass hover:border-[#a78b71]/30"}`}>
                {plan.featured ? (
                  <p className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#a78b71] px-4 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-black">Most Popular</p>
                ) : null}
                <h2 className="font-serif text-3xl font-bold italic text-white">{plan.name}</h2>
                <p className="mt-2 text-[11px] uppercase tracking-[0.25em] text-neutral-500">Best for: {plan.bestFor}</p>
                <p className="mt-6 text-5xl font-bold text-white">{plan.price}</p>
                <ul className="mt-6 grid gap-3 text-sm text-neutral-300">
                  {plan.features.map((feature) => <li key={feature}><span className="text-[#a78b71]">✓</span> {feature}</li>)}
                </ul>
                <details className="glass mt-6 rounded-2xl p-4">
                  <summary className="cursor-pointer list-none text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8d5b7]">Open inclusions +</summary>
                  <p className="mt-3 text-sm leading-6 text-neutral-400">Includes mobile-friendly design, clear content sections, contact CTA, browser testing, and handover guidance for VS Code and Vercel.</p>
                </details>
                <Link href="/contact" className="transition-lux mt-6 inline-flex w-full justify-center rounded-full bg-white px-6 py-3 text-[11px] font-bold uppercase tracking-[0.2em] text-black hover:bg-[#e8d5b7]">
                  Select {plan.name}
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
