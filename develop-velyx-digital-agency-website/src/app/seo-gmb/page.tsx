import type { Metadata } from "next";
import Link from "next/link";
import { BlurText } from "@/components/BlurText";
import { Reveal } from "@/components/Reveal";
import { images } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "SEO & GMB Ranking",
  description: "SEO optimization and Google Business Profile ranking services by Velyx Digital without map/location embeds.",
};

const seoSteps = [
  { title: "Technical SEO audit", value: "92%", text: "Speed, crawlability, Core Web Vitals, broken links, indexability, schema, and structure." },
  { title: "Keyword and content plan", value: "78%", text: "Service keywords, local intent, content clusters, internal linking, and competitive gaps." },
  { title: "Google Business Profile", value: "88%", text: "Categories, services, posts, photos, review workflow, Q&A, citations, and local ranking signals." },
  { title: "Monthly optimization", value: "96%", text: "Reports, ranking checks, conversion tracking, content improvements, and continuous action." },
];

export default function SeoGmbPage() {
  return (
    <main className="px-4 pb-20 pt-32 sm:px-6 lg:px-10">
      <section className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#c9b8a0]">Search visibility</p>
            <BlurText
              as="h1"
              text="SEO and GMB ranking that helps clients find you first."
              highlight={["first."]}
              className="mt-4 font-serif text-[clamp(2.5rem,6vw,5rem)] font-bold italic leading-[1.02] tracking-tight text-white"
            />
            <p className="mt-6 text-lg font-light leading-8 text-neutral-400">
              We improve your website foundation, local signals, Google Business Profile quality, and conversion paths.
              This page intentionally includes no map or location embed.
            </p>
            <Link href="/contact" className="transition-lux mt-8 inline-flex rounded-full bg-white px-7 py-4 text-[12px] font-bold uppercase tracking-[0.2em] text-black hover:bg-[#e8d5b7]">
              Improve my rankings
            </Link>
          </div>
          <Reveal>
            <div className="glass group overflow-hidden rounded-[40px] p-3">
              <img src={images.charts} alt="SEO analytics and growth charts" className="transition-lux min-h-[380px] w-full rounded-[32px] object-cover grayscale duration-700 group-hover:grayscale-0" />
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {seoSteps.map((step, i) => (
            <Reveal key={step.title} delay={(i % 2) * 0.08}>
              <details className="glass group transition-lux rounded-[32px] p-6 open:border-[#a78b71]/40 open:bg-white/[.05]">
                <summary className="cursor-pointer list-none">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-2xl font-bold text-white">{step.title}</h2>
                    <span className="font-serif text-2xl font-bold italic text-[#c9b8a0]">{step.value}</span>
                  </div>
                  <div className="mt-4 h-3 rounded-full bg-white/5">
                    <div className="h-3 rounded-full bg-gradient-to-r from-[#8a6f57] via-[#a78b71] to-[#e8d5b7]" style={{ width: step.value }} />
                  </div>
                </summary>
                <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-6 text-neutral-300">{step.text}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
