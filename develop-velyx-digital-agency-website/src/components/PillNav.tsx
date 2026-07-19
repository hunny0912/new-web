"use client";

/**
 * PillNav — GSAP-powered pill navigation adapted for Next.js App Router.
 * Rising-circle hover animation, rotating logo, responsive mobile menu.
 */

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export type PillNavItem = {
  label: string;
  href: string;
  ariaLabel?: string;
};

export interface PillNavProps {
  logo: string;
  logoAlt?: string;
  logoHref?: string;
  items: PillNavItem[];
  activeHref?: string;
  className?: string;
  ease?: string;
  baseColor?: string;
  pillColor?: string;
  hoveredPillTextColor?: string;
  pillTextColor?: string;
  initialLoadAnimation?: boolean;
}

export function PillNav({
  logo,
  logoAlt = "Logo",
  logoHref = "/",
  items,
  activeHref,
  className = "",
  ease = "power3.out",
  baseColor = "#c9b8a0",
  pillColor = "#141311",
  hoveredPillTextColor = "#0a0a0a",
  pillTextColor = "#e8d5b7",
  initialLoadAnimation = true,
}: PillNavProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const circleRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const tlRefs = useRef<Array<gsap.core.Timeline | null>>([]);
  const activeTweenRefs = useRef<Array<gsap.core.Tween | null>>([]);
  const logoImgRef = useRef<HTMLImageElement | null>(null);
  const logoTweenRef = useRef<gsap.core.Tween | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const navItemsRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const layout = () => {
      circleRefs.current.forEach((circle, index) => {
        if (!circle?.parentElement) return;

        const pill = circle.parentElement as HTMLElement;
        const rect = pill.getBoundingClientRect();
        const { width: w, height: h } = rect;

        const R = ((w * w) / 4 + h * h) / (2 * h);
        const D = Math.ceil(2 * R) + 2;
        const delta = Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
        const originY = D - delta;

        circle.style.width = `${D}px`;
        circle.style.height = `${D}px`;
        circle.style.bottom = `-${delta}px`;

        gsap.set(circle, { xPercent: -50, scale: 0, transformOrigin: `50% ${originY}px` });

        const label = pill.querySelector<HTMLElement>(".pill-label");
        const hover = pill.querySelector<HTMLElement>(".pill-label-hover");

        if (label) gsap.set(label, { y: 0 });
        if (hover) gsap.set(hover, { y: h + 12, opacity: 0 });

        tlRefs.current[index]?.kill();
        const tl = gsap.timeline({ paused: true });

        tl.to(circle, { scale: 1.2, xPercent: -50, duration: 0.8, ease, overwrite: "auto" }, 0);
        if (label) tl.to(label, { y: -(h + 8), duration: 0.6, ease, overwrite: "auto" }, 0);
        if (hover) {
          gsap.set(hover, { y: Math.ceil(h + 20), opacity: 0 });
          tl.to(hover, { y: 0, opacity: 1, duration: 0.6, ease, overwrite: "auto" }, 0);
        }

        tlRefs.current[index] = tl;
      });
    };

    layout();
    const onResize = () => layout();
    window.addEventListener("resize", onResize);
    if (document.fonts) document.fonts.ready.then(layout).catch(() => {});

    if (initialLoadAnimation) {
      if (logoRef.current) {
        gsap.set(logoRef.current, { scale: 0, opacity: 0 });
        gsap.to(logoRef.current, { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.7)" });
      }
      if (navItemsRef.current) {
        const listItems = navItemsRef.current.querySelectorAll("li");
        gsap.set(listItems, { opacity: 0, x: -20 });
        gsap.to(listItems, { opacity: 1, x: 0, duration: 0.6, stagger: 0.05, ease: "power2.out", delay: 0.2 });
      }
    }

    return () => window.removeEventListener("resize", onResize);
  }, [items, ease, initialLoadAnimation]);

  const handleEnter = (i: number) => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(tl.duration(), { duration: 0.4, ease, overwrite: "auto" });
  };

  const handleLeave = (i: number) => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(0, { duration: 0.3, ease, overwrite: "auto" });
  };

  const handleLogoEnter = () => {
    const img = logoImgRef.current;
    if (!img) return;
    logoTweenRef.current?.kill();
    logoTweenRef.current = gsap.to(img, {
      rotate: 360,
      duration: 0.8,
      ease: "elastic.out(1, 0.5)",
      overwrite: "auto",
      onComplete: () => gsap.set(img, { rotate: 0 }),
    });
  };

  const toggleMobileMenu = () => {
    const next = !isMobileMenuOpen;
    setIsMobileMenuOpen(next);
    const menu = mobileMenuRef.current;
    if (menu) {
      if (next) {
        gsap.set(menu, { display: "block", opacity: 0, y: -20 });
        gsap.to(menu, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" });
      } else {
        gsap.to(menu, {
          opacity: 0,
          y: -20,
          duration: 0.3,
          ease: "power3.in",
          onComplete: () => gsap.set(menu, { display: "none" }),
        });
      }
    }
  };

  const cssVars = {
    "--base": baseColor,
    "--pill-bg": pillColor,
    "--hover-text": hoveredPillTextColor,
    "--pill-text": pillTextColor,
    "--nav-h": "46px",
  } as React.CSSProperties;

  return (
    <div className={`relative z-[1000] w-full ${className}`} style={cssVars}>
      <nav className="flex w-full items-center justify-between gap-4 md:justify-center" aria-label="Primary">
        <div ref={logoRef} onMouseEnter={handleLogoEnter} className="shrink-0">
          <Link
            href={logoHref}
            aria-label="Velyx Digital home"
            className="flex items-center justify-center overflow-hidden rounded-full border border-white/10 bg-black transition-transform hover:scale-105 active:scale-95"
            style={{ width: "var(--nav-h)", height: "var(--nav-h)" }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <img src={logo} alt={logoAlt} ref={logoImgRef} className="pointer-events-none h-9 w-9 object-contain" />
          </Link>
        </div>

        {/* Desktop pills */}
        <div
          ref={navItemsRef}
          className="hidden items-center rounded-full border border-white/10 px-1.5 md:flex"
          style={{ height: "var(--nav-h)", background: "rgba(255,255,255,0.04)", backdropFilter: "blur(10px)" }}
        >
          <ul role="menubar" className="m-0 flex h-full list-none items-stretch gap-1.5 p-0">
            {items.map((item, i) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href} role="none" className="flex items-center">
                  <Link
                    role="menuitem"
                    href={item.href}
                    aria-label={item.ariaLabel || item.label}
                    onMouseEnter={() => handleEnter(i)}
                    onMouseLeave={() => handleLeave(i)}
                    className="relative box-border inline-flex h-[calc(var(--nav-h)-12px)] cursor-pointer items-center justify-center self-center overflow-hidden rounded-full px-4 text-[11px] font-semibold uppercase tracking-[0.18em] no-underline transition-colors duration-200 hover:z-10 lg:px-5"
                    style={{ background: "var(--pill-bg)", color: "var(--pill-text)" }}
                  >
                    <span
                      className="pointer-events-none absolute bottom-0 left-1/2 z-[1] block rounded-full"
                      style={{ background: "var(--base)", willChange: "transform" }}
                      aria-hidden="true"
                      ref={(el) => {
                        circleRefs.current[i] = el;
                      }}
                    />
                    <span className="label-stack relative z-[2] inline-block overflow-hidden py-1 leading-none">
                      <span className="pill-label relative z-[2] inline-block" style={{ willChange: "transform" }}>
                        {item.label}
                      </span>
                      <span
                        className="pill-label-hover absolute left-0 top-1 z-[3] inline-block w-full text-center"
                        style={{ color: "var(--hover-text)", willChange: "transform, opacity" }}
                        aria-hidden="true"
                      >
                        {item.label}
                      </span>
                    </span>
                    {isActive ? (
                      <span
                        className="absolute -bottom-0.5 left-1/2 z-[4] h-1 w-1 -translate-x-1/2 rounded-full"
                        style={{ background: "var(--base)" }}
                        aria-hidden="true"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          className="flex items-center justify-center rounded-full border border-white/10 text-[#e8d5b7] transition-transform active:scale-90 md:hidden"
          style={{ width: "var(--nav-h)", height: "var(--nav-h)", background: "rgba(255,255,255,0.04)" }}
        >
          <span className="text-xl leading-none">{isMobileMenuOpen ? "×" : "☰"}</span>
        </button>
      </nav>

      {/* Mobile dropdown */}
      <div
        ref={mobileMenuRef}
        className="glass-strong absolute left-0 right-0 top-full z-[999] mt-3 hidden overflow-hidden rounded-3xl shadow-2xl md:hidden"
        style={{ background: "rgba(10,10,10,0.92)" }}
      >
        <ul className="m-0 flex list-none flex-col gap-1 p-2">
          {items.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block rounded-2xl px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] transition-all ${
                    isActive ? "bg-[#c9b8a0] text-[#0a0a0a]" : "text-[#c9b8a0]/80 hover:bg-white/5 hover:text-[#e8d5b7]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default PillNav;
