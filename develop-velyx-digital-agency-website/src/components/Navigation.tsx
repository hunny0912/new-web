"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PillNav } from "@/components/PillNav";
import { navItems } from "@/lib/site-data";

export function Navigation() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#0a0a0a]/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-10">
        <Link href="/" className="hidden shrink-0 items-center gap-3 lg:flex">
          <span className="font-serif text-xl font-bold italic tracking-tight text-white">
            Velyx <span className="text-[#a78b71]">Digital</span>
          </span>
        </Link>
        <div className="flex-1">
          <PillNav
            logo="/logo.png"
            logoAlt="Velyx Digital logo"
            items={navItems}
            activeHref={pathname ?? "/"}
            baseColor="#c9b8a0"
            pillColor="#161412"
            pillTextColor="#c9b8a0"
            hoveredPillTextColor="#0a0a0a"
          />
        </div>
        <Link
          href="/contact"
          className="transition-lux hidden shrink-0 rounded-full bg-white px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-black hover:bg-[#e8d5b7] lg:inline-flex"
        >
          Start Free Trial
        </Link>
      </div>
    </header>
  );
}
