"use client";

import { FormEvent, useState } from "react";
import { brand } from "@/lib/site-data";

type Status = "idle" | "loading" | "success" | "error";

const inputClass =
  "rounded-2xl border border-white/10 bg-black/60 px-4 py-3 font-medium text-white outline-none ring-[#a78b71]/40 transition placeholder:text-neutral-600 focus:ring-4";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message || "Unable to submit query right now.");
      }

      setStatus("success");
      setMessage(payload.message || "Your query has been received.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-strong gold-glow rounded-[32px] p-5 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#c9b8a0]">
          Full name
          <input name="name" required minLength={2} className={inputClass} placeholder="Your name" />
        </label>
        <label className="grid gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#c9b8a0]">
          Email
          <input name="email" type="email" required className={inputClass} placeholder="you@example.com" />
        </label>
        <label className="grid gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#c9b8a0]">
          Phone
          <input name="phone" className={inputClass} placeholder="Phone number" />
        </label>
        <label className="grid gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#c9b8a0]">
          Service needed
          <select name="service" className={inputClass}>
            <option>Website Design</option>
            <option>SEO</option>
            <option>GMB Ranking</option>
            <option>UI/UX</option>
            <option>Full Digital Growth</option>
          </select>
        </label>
      </div>
      <label className="mt-5 grid gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#c9b8a0]">
        Project details
        <textarea
          name="details"
          required
          minLength={10}
          rows={6}
          className={inputClass}
          placeholder="Tell us about your business, goals, website type, SEO/GMB needs, timeline, and budget."
        />
      </label>
      <input type="hidden" name="recipient" value={brand.queryRecipient} />
      <button
        disabled={status === "loading"}
        className="transition-lux mt-6 w-full rounded-full bg-white px-7 py-4 text-[12px] font-bold uppercase tracking-[0.2em] text-black hover:bg-[#e8d5b7] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "loading" ? "Sending..." : `Send query to ${brand.queryRecipient}`}
      </button>
      {message ? (
        <p className={`mt-4 rounded-2xl px-4 py-3 text-sm font-semibold ${status === "success" ? "bg-[#a78b71]/15 text-[#e8d5b7]" : "bg-rose-300/10 text-rose-200"}`}>
          {message}
        </p>
      ) : null}
    </form>
  );
}
