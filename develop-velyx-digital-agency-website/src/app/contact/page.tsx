import type { Metadata } from "next";
import { BlurText } from "@/components/BlurText";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { brand } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Velyx Digital for websites, SEO, GMB ranking, UI/UX, and digital growth projects.",
};

export default function ContactPage() {
  return (
    <main className="px-4 pb-20 pt-32 sm:px-6 lg:px-10">
      <section className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#a78b71]">Contact Velyx Digital</p>
          <BlurText
            as="h1"
            text="Tell us what you want to build or rank."
            highlight={["build", "rank."]}
            className="mt-4 font-serif text-[clamp(2.5rem,6vw,5rem)] font-bold italic leading-[1.02] tracking-tight text-white"
          />
          <p className="mt-6 text-lg font-light leading-8 text-neutral-400">
            No map and no location block are included. Use the form, email, or phone number below.
          </p>
          <div className="mt-8 grid gap-4">
            <a href={`mailto:${brand.email}`} className="glass transition-lux rounded-3xl p-5 font-semibold text-white hover:border-[#a78b71]/40">
              Email: <span className="text-[#c9b8a0]">{brand.email}</span>
            </a>
            <a href={`tel:${brand.phone}`} className="glass transition-lux rounded-3xl p-5 font-semibold text-white hover:border-[#a78b71]/40">
              Phone: <span className="text-[#c9b8a0]">{brand.phone}</span>
            </a>
            <div className="glass rounded-3xl border-[#a78b71]/25 p-5 text-sm leading-6 text-[#c9b8a0]">
              All website form queries are stored in PostgreSQL and can be emailed to {brand.queryRecipient} when
              RESEND_API_KEY is added on Vercel.
            </div>
          </div>
        </div>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </section>
    </main>
  );
}
