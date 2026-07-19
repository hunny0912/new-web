"use client";

import { FormEvent, useState } from "react";

const inputClass =
  "rounded-2xl border border-white/10 bg-black/60 px-4 py-3 text-white outline-none ring-[#a78b71]/40 focus:ring-4 placeholder:text-neutral-600";

export function LoginPanel() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Demo login screen is ready. Connect this form to your real authentication provider when you add a dashboard.");
  }

  return (
    <form onSubmit={handleSubmit} className="glass-strong gold-glow mx-auto w-full max-w-md rounded-[32px] p-6 sm:p-8">
      <div className="text-center">
        <span className="glass mx-auto grid h-20 w-20 place-items-center rounded-full">
          <img src="/logo.png" alt="Velyx Digital logo" className="h-14 w-14 object-contain" />
        </span>
        <h1 className="mt-5 font-serif text-3xl font-bold italic text-white">Client Login</h1>
        <p className="mt-2 text-sm text-neutral-400">Future client portal for projects, reports, invoices, and SEO updates.</p>
      </div>
      <label className="mt-8 grid gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#c9b8a0]">
        Email
        <input type="email" required placeholder="client@example.com" className={inputClass} />
      </label>
      <label className="mt-5 grid gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#c9b8a0]">
        Password
        <input type="password" required placeholder="••••••••" className={inputClass} />
      </label>
      <div className="mt-4 flex items-center justify-between text-sm text-neutral-400">
        <label className="flex items-center gap-2"><input type="checkbox" className="accent-[#a78b71]" /> Remember me</label>
        <button type="button" className="font-semibold text-[#c9b8a0]">Forgot?</button>
      </div>
      <button className="transition-lux mt-6 w-full rounded-full bg-white px-7 py-4 text-[12px] font-bold uppercase tracking-[0.2em] text-black hover:bg-[#e8d5b7]">
        Open Portal
      </button>
      {message ? <p className="mt-4 rounded-2xl bg-[#a78b71]/15 px-4 py-3 text-sm font-semibold text-[#e8d5b7]">{message}</p> : null}
    </form>
  );
}
