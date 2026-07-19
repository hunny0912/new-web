import type { Metadata } from "next";
import { BlurText } from "@/components/BlurText";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Vercel Hosting & Domain Guide",
  description: "How to deploy Velyx Digital on Vercel, connect a domain, and configure environment variables.",
};

const steps = [
  {
    title: "1. Open in VS Code",
    details: ["Install Node.js LTS.", "Open the project folder in VS Code.", "Run `npm install` once, then `npm run dev` for local preview."],
  },
  {
    title: "2. Push code to GitHub",
    details: ["Create a new GitHub repository.", "Commit your files and push the project.", "Do not upload secret keys directly in code."],
  },
  {
    title: "3. Deploy on Vercel",
    details: ["Go to vercel.com and import the GitHub repository.", "Framework preset should be Next.js automatically.", "Add `DATABASE_URL` in Project Settings → Environment Variables if using contact storage."],
  },
  {
    title: "4. Enable email forwarding",
    details: ["Create a Resend account if you want automatic form emails.", "Add `RESEND_API_KEY` in Vercel Environment Variables.", "Optionally set `CONTACT_FROM_EMAIL` to your verified sender domain email."],
  },
  {
    title: "5. Attach your own domain",
    details: ["In Vercel, open Project → Settings → Domains.", "Add your domain, for example `velyxdigital.in` or `www.velyxdigital.in`.", "Vercel will show DNS records. Add those records in your domain provider panel.", "Common setup: set an A record for root domain to Vercel's IP and a CNAME for `www` to Vercel's provided target.", "Wait for DNS propagation, then Vercel will issue SSL automatically."],
  },
];

export default function DeployPage() {
  return (
    <main className="px-4 pb-20 pt-32 sm:px-6 lg:px-10">
      <section className="mx-auto max-w-5xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-[#a78b71]">Hosting guide</p>
        <BlurText
          as="h1"
          text="How to host on Vercel and attach your domain."
          highlight={["Vercel", "domain."]}
          className="mt-4 font-serif text-[clamp(2.5rem,6vw,5rem)] font-bold italic leading-[1.02] tracking-tight text-white"
        />
        <p className="mt-6 text-lg font-light leading-8 text-neutral-400">
          This project is built with Next.js, React, Node.js route handlers, GSAP, Tailwind CSS, and Drizzle ORM, so it
          is comfortable to edit in VS Code and deploy on Vercel.
        </p>

        <div className="mt-12 grid gap-5">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.05}>
              <details open={index === 0} className="glass group transition-lux rounded-[24px] p-6 open:border-[#a78b71]/40 open:bg-white/[.05]">
                <summary className="cursor-pointer list-none font-serif text-2xl font-bold italic text-white">
                  {step.title}
                  <span className="float-right text-[#a78b71] group-open:hidden">+</span>
                  <span className="float-right hidden text-[#e8d5b7] group-open:inline">−</span>
                </summary>
                <ul className="mt-5 grid gap-3 text-sm leading-6 text-neutral-300">
                  {step.details.map((detail) => <li key={detail}>• {detail}</li>)}
                </ul>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
