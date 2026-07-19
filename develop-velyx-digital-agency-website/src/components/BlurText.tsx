"use client";

/**
 * BlurText — per-letter scroll reveal: fade in, slide up, and blur reduction,
 * staggered per character. Triggers via IntersectionObserver so it works
 * smoothly on both mobile and desktop.
 */

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

interface BlurTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  /** Delay between letters in seconds */
  stagger?: number;
  /** Words to highlight in gold */
  highlight?: string[];
}

export function BlurText({ text, as: Tag = "h2", className = "", stagger = 0.028, highlight = [] }: BlurTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  let letterIndex = 0;
  const words = text.split(" ");
  const content: ReactNode[] = words.map((word, wi) => {
    const isGold = highlight.some((h) => word.toLowerCase().replace(/[.,!?]/g, "") === h.toLowerCase());
    return (
      <span key={wi} className="inline-block whitespace-nowrap">
        {word.split("").map((char, ci) => {
          const delay = letterIndex++ * stagger;
          return (
            <span
              key={ci}
              className={`blur-letter ${isGold ? "text-[#a78b71]" : ""}`}
              style={{ animationDelay: `${delay}s` }}
              aria-hidden="true"
            >
              {char}
            </span>
          );
        })}
        {wi < words.length - 1 ? <span aria-hidden="true">&nbsp;</span> : null}
      </span>
    );
  });

  return (
    <Tag ref={ref} className={`blur-text ${visible ? "is-visible" : ""} ${className}`}>
      <span className="sr-only">{text}</span>
      {content}
    </Tag>
  );
}

export default BlurText;
