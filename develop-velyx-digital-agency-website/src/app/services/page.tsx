import type { Metadata } from "next";
import Link from "next/link";
import { BlurText } from "@/components/BlurText";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Velyx Digital services including websites, SEO, GMB ranking, UI/UX, funnels, and maintenance.",
};

export default function ServicesPage() {
  return (
    <main className="px-4 pb-20 pt-32 sm:px-6 lg:px-10">
      <section className="mx-auto max-w-7xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#a78b71]">Open every option</p>
        <BlurText
          as="h1"
          text="Digital services built to launch, rank, and convert."
          highlight={["rank,", "convert."]}
          className="mt-4 max-w-4xl font-serif text-[clamp(2.5rem,7vw,5.5rem)] font-bold italic leading-[1.02] tracking-tight text-white"
        />
        <p className="mt-6 max-w-3xl text-lg font-light leading-8 text-neutral-400">
          Every service card below is openable so clients can understand exactly what Velyx Digital provides.
        </p>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={(index % 2) * 0.08}>
              <details open={index === 0} className="glass group transition-lux rounded-[32px] p-6 open:border-[#a78b71]/40 open:bg-white/[.05]">
                <summary className="cursor-pointer list-none">
                  <div className="flex items-start gap-5">
                    <span className="transition-lux grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#a78b71]/10 text-2xl text-[#c9b8a0] group-hover:scale-110">{service.icon}</span>
                    <div>
                      <h2 className="text-2xl font-bold text-white">{service.title}</h2>
                      <p className="mt-2 text-sm leading-6 text-neutral-400">{service.summary}</p>
                    </div>
                  </div>
                  <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#a78b71] group-open:hidden">Open details +</p>
                  <p className="mt-5 hidden text-[11px] font-bold uppercase tracking-[0.2em] text-[#e8d5b7] group-open:block">Close details −</p>
                </summary>
                <div className="mt-6 rounded-3xl bg-black/40 p-5">
                  <ul className="grid gap-3 text-sm leading-6 text-neutral-300">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex gap-3"><span className="text-[#a78b71]">✓</span><span>{detail}</span></li>
                    ))}
                  </ul>
                </div>
              </details>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="glass gold-glow mt-12 rounded-[32px] p-8 text-center">
            <h2 className="font-serif text-3xl font-bold italic text-white">Not sure what you need?</h2>
            <p className="mx-auto mt-3 max-w-2xl font-light text-neutral-400">Send us your goal and we&apos;ll recommend the right website, SEO, and GMB plan.</p>
            <Link href="/contact" className="transition-lux mt-6 inline-flex rounded-full bg-white px-7 py-4 text-[12px] font-bold uppercase tracking-[0.2em] text-black hover:bg-[#e8d5b7]">
              Get a free recommendation
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
