import type { Metadata } from "next";
import Link from "next/link";
import { BlurText } from "@/components/BlurText";
import { Reveal } from "@/components/Reveal";
import { images } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Website Design",
  description: "Custom responsive websites, ecommerce, landing pages, dashboards, and full-stack web applications by Velyx Digital.",
};

const websiteTypes = [
  ["Business website", "Professional service pages, about, contact, testimonials, and conversion CTAs."],
  ["Ecommerce website", "Product pages, checkout-ready structure, categories, trust blocks, and offers."],
  ["Landing page", "Ad-ready one-page funnel for leads, bookings, calls, and launch campaigns."],
  ["Portfolio website", "Modern creative showcases for agencies, creators, coaches, and consultants."],
  ["Custom web app", "Login-ready dashboards, API routes, database-backed features, and scalable structure."],
];

export default function WebDesignPage() {
  return (
    <main className="px-4 pb-20 pt-32 sm:px-6 lg:px-10">
      <section className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#a78b71]">React + Node.js friendly</p>
          <BlurText
            as="h1"
            text="Websites that feel expensive, load fast, and work everywhere."
            highlight={["expensive,", "fast,"]}
            className="mt-4 font-serif text-[clamp(2.5rem,6vw,5rem)] font-bold italic leading-[1.02] tracking-tight text-white"
          />
          <p className="mt-6 text-lg font-light leading-8 text-neutral-400">
            Velyx Digital builds responsive, SEO-ready websites with editorial UI/UX, GSAP animations, Node.js API routes,
            clean folders, and Vercel deployment compatibility.
          </p>
          <Link href="/contact" className="transition-lux mt-8 inline-flex rounded-full bg-white px-7 py-4 text-[12px] font-bold uppercase tracking-[0.2em] text-black hover:bg-[#e8d5b7]">
            Request a website quote
          </Link>
        </div>
        <Reveal>
          <div className="glass group overflow-hidden rounded-[40px] p-3">
            <img src={images.analytics} alt="Laptop dashboard representing website design and analytics" className="transition-lux min-h-[380px] w-full rounded-[32px] object-cover grayscale duration-700 group-hover:grayscale-0" />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto mt-16 max-w-7xl">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {websiteTypes.map(([title, description], i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <details className="glass group transition-lux rounded-[24px] p-6 open:border-[#a78b71]/40 open:bg-white/[.05]">
                <summary className="cursor-pointer list-none text-xl font-bold text-white">
                  {title}
                  <span className="float-right text-[#a78b71] group-open:hidden">+</span>
                  <span className="float-right hidden text-[#e8d5b7] group-open:inline">−</span>
                </summary>
                <p className="mt-4 text-sm leading-6 text-neutral-400">{description}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
