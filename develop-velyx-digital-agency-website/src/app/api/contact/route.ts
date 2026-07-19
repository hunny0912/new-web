import { NextResponse } from "next/server";
import { db } from "@/db";
import { contactQueries } from "@/db/schema";
import { brand } from "@/lib/site-data";
import { sql } from "drizzle-orm";

export const runtime = "nodejs";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  details?: string;
  recipient?: string;
};

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

async function ensureContactTable() {
  await db.execute(sql`
    create table if not exists contact_queries (
      id serial primary key,
      name text not null,
      email text not null,
      phone text,
      service text not null,
      details text not null,
      recipient text not null,
      created_at timestamptz not null default now()
    )
  `);
}

async function sendWithResend(payload: Required<Pick<ContactPayload, "name" | "email" | "service" | "details">> & { phone: string; recipient: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Velyx Digital <onboarding@resend.dev>",
      to: [brand.queryRecipient],
      reply_to: payload.email,
      subject: `New Velyx Digital query: ${payload.service}`,
      text: `New query for Velyx Digital\n\nName: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone || "Not provided"}\nService: ${payload.service}\nRecipient: ${payload.recipient}\n\nDetails:\n${payload.details}`,
    }),
  });

  return response.ok;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = clean(body.name);
    const email = clean(body.email).toLowerCase();
    const phone = clean(body.phone);
    const service = clean(body.service) || "Website Design";
    const details = clean(body.details);
    const recipient = brand.queryRecipient;

    if (name.length < 2 || !email.includes("@") || details.length < 10) {
      return NextResponse.json({ message: "Please enter a valid name, email, and project details." }, { status: 400 });
    }

    await ensureContactTable();
    await db.insert(contactQueries).values({ name, email, phone, service, details, recipient });

    const emailed = await sendWithResend({ name, email, phone, service, details, recipient });

    return NextResponse.json({
      message: emailed
        ? `Thanks ${name}. Your query was saved and emailed to ${brand.queryRecipient}.`
        : `Thanks ${name}. Your query was saved. To auto-email it to ${brand.queryRecipient} on Vercel, add RESEND_API_KEY in Environment Variables.`,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Unable to submit your query right now. Please email info@velyxdigital.in directly." }, { status: 500 });
  }
}
