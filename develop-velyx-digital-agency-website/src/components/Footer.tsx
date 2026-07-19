import Link from "next/link";
import { brand, navItems } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a] px-4 py-14 text-slate-300 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.3fr_.6fr_.6fr_.9fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="glass grid h-14 w-14 place-items-center rounded-full">
              <img src="/logo.png" alt="Velyx Digital logo" className="h-10 w-10 object-contain" />
            </span>
            <div>
              <p className="font-serif text-2xl font-bold italic text-white">
                Velyx <span className="text-[#a78b71]">Digital</span>
              </p>
              <p className="text-xs uppercase tracking-[0.3em] text-[#c9b8a0]">Digital Growth Studio</p>
            </div>
          </div>
          <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-400">{brand.tagline}</p>
          <div className="mt-6 flex gap-3">
            {["𝕏", "in", "ig"].map((icon) => (
              <span key={icon} className="transition-lux grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/15 text-sm text-[#c9b8a0] hover:border-[#a78b71] hover:text-[#e8d5b7]">
                {icon}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#a78b71]">Pages</h2>
          <div className="mt-5 grid gap-3 text-sm text-neutral-400">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition-lux hover:text-[#e8d5b7]">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#a78b71]">Contact</h2>
          <div className="mt-5 grid gap-3 text-sm text-neutral-400">
            <a href={`mailto:${brand.email}`} className="transition-lux hover:text-[#e8d5b7]">{brand.email}</a>
            <a href={`tel:${brand.phone}`} className="transition-lux hover:text-[#e8d5b7]">{brand.phone}</a>
            <Link href="/deploy" className="transition-lux hover:text-[#e8d5b7]">Vercel + Domain Guide</Link>
            <Link href="/login" className="transition-lux hover:text-[#e8d5b7]">Client Login</Link>
          </div>
        </div>
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#a78b71]">Join Digest</h2>
          <p className="mt-5 text-sm text-neutral-400">Growth tips, SEO checklists, and design drops.</p>
          <form action="/contact" className="glass mt-4 flex items-center rounded-full p-1.5">
            <input
              type="email"
              placeholder="Your email"
              aria-label="Email for digest"
              className="w-full bg-transparent px-4 py-2 text-sm text-white outline-none placeholder:text-neutral-500"
            />
            <button aria-label="Subscribe" className="transition-lux grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#a78b71] text-black hover:bg-[#e8d5b7]">
              →
            </button>
          </form>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <p className="uppercase tracking-[0.2em]">Next.js · React · Node.js · GSAP · Drizzle</p>
      </div>
    </footer>
  );
}
