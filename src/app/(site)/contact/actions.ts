"use server";

import { headers } from "next/headers";
import { getStore } from "@/lib/store";

export type EnquiryResult = { ok: true } | { ok: false; error: string };

const recent = new Map<string, number[]>();
const LIMIT = 5; // per IP per 10 minutes
const WINDOW = 10 * 60_000;

const clip = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);

/** Public action: saves a website enquiry for the admin panel. */
export async function submitEnquiry(form: FormData): Promise<EnquiryResult> {
  // Honeypot: real visitors never fill this hidden field.
  if (clip(form.get("website"), 200)) return { ok: true };

  const name = clip(form.get("name"), 120);
  const phone = clip(form.get("phone"), 20);
  const topic = clip(form.get("topic"), 80);
  const email = clip(form.get("email"), 160);
  if (name.length < 2) return { ok: false, error: "Please enter your name." };
  if (!/^[0-9+\s-]{8,20}$/.test(phone)) return { ok: false, error: "Please enter a valid phone number." };
  if (!topic) return { ok: false, error: "Please choose what you are interested in." };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Please enter a valid email, or leave it empty." };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (hits.length >= LIMIT) return { ok: false, error: "Too many enquiries from this connection. Please call or WhatsApp us." };
  recent.set(ip, [...hits, now]);

  try {
    await getStore().addEnquiry({
      name,
      phone,
      topic,
      email,
      company: clip(form.get("company"), 160),
      message: clip(form.get("message"), 2000),
    });
    return { ok: true };
  } catch (error) {
    console.error("[enquiry] could not save:", error);
    return { ok: false, error: "We could not save your enquiry just now." };
  }
}
