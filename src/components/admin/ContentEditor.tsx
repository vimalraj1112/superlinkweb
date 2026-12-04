"use client";

import { useState, useTransition } from "react";
import { ArrowDown, ArrowUp, Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import { resetContent, saveContent } from "@/app/admin/actions";
import type { CompanyEdit, Faq, ProductEdit, ServiceEdit, Stat, Testimonial } from "@/lib/content-schema";

/* ---------- shared bits ---------- */

const input =
  "mt-1.5 block w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-[14.5px] text-ink outline-none transition-colors focus:border-navy focus:ring-2 focus:ring-navy/15";
const card = "rounded-2xl border border-line bg-white p-6 shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)]";
const smallBtn =
  "inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-1.5 text-[13px] font-semibold text-ink transition-colors hover:border-navy hover:text-navy disabled:opacity-40";

function Field({ label, value, onChange, hint, type = "text" }: { label: string; value: string; onChange: (v: string) => void; hint?: string; type?: string }) {
  return (
    <label className="block text-[13.5px] font-semibold text-ink">
      {label}
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className={input} />
      {hint && <span className="mt-1 block text-[12.5px] font-normal text-muted">{hint}</span>}
    </label>
  );
}

function Area({ label, value, onChange, rows = 3 }: { label: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <label className="block text-[13.5px] font-semibold text-ink">
      {label}
      <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)} className={input} />
    </label>
  );
}

const move = <T,>(arr: T[], i: number, by: number) => {
  const j = i + by;
  if (j < 0 || j >= arr.length) return arr;
  const next = [...arr];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
};

/** Up / down / remove buttons for one row in a list. */
function RowTools({ index, count, onMove, onRemove }: { index: number; count: number; onMove: (by: number) => void; onRemove: () => void }) {
  return (
    <div className="flex gap-1.5">
      <button type="button" className={smallBtn} onClick={() => onMove(-1)} disabled={index === 0} aria-label="Move up"><ArrowUp className="size-3.5" /></button>
      <button type="button" className={smallBtn} onClick={() => onMove(1)} disabled={index === count - 1} aria-label="Move down"><ArrowDown className="size-3.5" /></button>
      <button type="button" className={`${smallBtn} hover:border-red-400 hover:text-red-600`} onClick={onRemove} aria-label="Remove"><Trash2 className="size-3.5" /></button>
    </div>
  );
}

/** A list of short lines (highlights, points, audience). */
function LineList({ label, items, onChange, max }: { label: string; items: string[]; onChange: (v: string[]) => void; max: number }) {
  return (
    <div>
      <p className="text-[13.5px] font-semibold text-ink">{label}</p>
      <ul className="mt-1.5 space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            <input value={item} onChange={(e) => onChange(items.map((x, j) => (j === i ? e.target.value : x)))} className={`${input} mt-0`} />
            <RowTools index={i} count={items.length} onMove={(by) => onChange(move(items, i, by))} onRemove={() => onChange(items.filter((_, j) => j !== i))} />
          </li>
        ))}
      </ul>
      {items.length < max && (
        <button type="button" className={`${smallBtn} mt-2`} onClick={() => onChange([...items, ""])}><Plus className="size-3.5" /> Add line</button>
      )}
    </div>
  );
}

/**
 * Save / reset bar shared by every section. Empty rows are dropped on save,
 * and a section that ends up empty goes back to the original text.
 */
function useSection<T>(section: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();

  const update = (v: T) => {
    setValue(v);
    setDirty(true);
    setMessage(null);
  };

  const run = (action: () => Promise<{ ok: true; value: unknown } | { ok: false; error: string }>, done: string) =>
    startTransition(async () => {
      try {
        const res = await action();
        if (res.ok) {
          setValue(res.value as T);
          setDirty(false);
          setMessage({ kind: "ok", text: done });
        } else setMessage({ kind: "error", text: res.error });
      } catch {
        setMessage({ kind: "error", text: "Could not reach the server. Please try again." });
      }
    });

  const bar = (
    <div className="sticky bottom-0 z-10 -mx-1 mt-8 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-white/95 p-3 shadow-[0_-8px_24px_-16px_rgba(11,21,51,.25)] backdrop-blur">
      <button
        type="button"
        disabled={pending || !dirty}
        onClick={() => run(() => saveContent(section, value), "Saved. The website shows the new text now.")}
        className="inline-flex h-11 items-center gap-2 rounded-lg bg-navy px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-navy-700 disabled:opacity-50"
      >
        <Save className="size-4" /> {pending ? "Saving…" : "Save changes"}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          if (confirm("Put this whole section back to the original website text? Your edits here will be lost.")) run(() => resetContent(section), "Back to the original text.");
        }}
        className="inline-flex h-11 items-center gap-2 rounded-lg border border-line px-4 text-[14px] font-semibold text-ink transition-colors hover:border-navy"
      >
        <RotateCcw className="size-4" /> Reset to original
      </button>
      {dirty && !pending && <span className="text-[13.5px] font-medium text-amber-700">Unsaved changes</span>}
      {message && (
        <span role="status" className={`text-[13.5px] font-medium ${message.kind === "ok" ? "text-green-700" : "text-red-700"}`}>{message.text}</span>
      )}
    </div>
  );

  return { value, update, bar };
}

/* ---------- sections ---------- */

export function CompanyEditor({ initial }: { initial: CompanyEdit }) {
  const { value: v, update, bar } = useSection("company", initial);
  const set = (k: keyof CompanyEdit) => (x: string) => update({ ...v, [k]: x });
  return (
    <div className={card}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone" value={v.phone} onChange={set("phone")} hint="Shown in the header, footer and contact page." />
        <Field label="WhatsApp number" value={v.whatsapp} onChange={set("whatsapp")} hint="Every WhatsApp button uses this number." />
        <Field label="Email" type="email" value={v.email} onChange={set("email")} />
        <Field label="LinkedIn link" value={v.linkedin} onChange={set("linkedin")} hint="Must start with https://" />
        <Field label="Instagram link" value={v.instagram} onChange={set("instagram")} hint="Must start with https://" />
        <Field label="Facebook link" value={v.facebook} onChange={set("facebook")} hint="Must start with https://" />
        <div className="sm:col-span-2">
          <Area label="Office address" value={v.address} onChange={set("address")} rows={2} />
          <p className="mt-1 text-[12.5px] text-muted">The map on the contact page follows this address.</p>
        </div>
      </div>
      {bar}
    </div>
  );
}

export function StatsEditor({ initial }: { initial: Stat[] }) {
  const { value: rows, update, bar } = useSection("stats", initial);
  const set = (i: number, patch: Partial<Stat>) => update(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  return (
    <div className={card}>
      <p className="text-[14px] text-muted">The counting numbers on the home, about and connectivity pages. Up to 4.</p>
      <ul className="mt-5 space-y-4">
        {rows.map((r, i) => (
          <li key={i} className="grid items-end gap-3 rounded-xl border border-line bg-mist p-4 sm:grid-cols-[110px_80px_1fr_auto]">
            <Field label="Number" type="number" value={String(r.value)} onChange={(x) => set(i, { value: Number(x) })} />
            <Field label="After it" value={r.suffix} onChange={(x) => set(i, { suffix: x })} hint="e.g. + or %" />
            <Field label="Label" value={r.label} onChange={(x) => set(i, { label: x })} />
            <div className="pb-1"><RowTools index={i} count={rows.length} onMove={(by) => update(move(rows, i, by))} onRemove={() => update(rows.filter((_, j) => j !== i))} /></div>
          </li>
        ))}
      </ul>
      {rows.length < 4 && (
        <button type="button" className={`${smallBtn} mt-3`} onClick={() => update([...rows, { value: 0, suffix: "+", label: "" }])}><Plus className="size-3.5" /> Add number</button>
      )}
      {bar}
    </div>
  );
}

export function ProductsEditor({ initial, names }: { initial: Record<string, ProductEdit>; names: { slug: string; name: string }[] }) {
  const { value: all, update, bar } = useSection("products", initial);
  const [slug, setSlug] = useState(names[0]?.slug ?? "");
  const p = all[slug];
  const set = (patch: Partial<ProductEdit>) => update({ ...all, [slug]: { ...p, ...patch } });
  if (!p) return null;
  return (
    <div className={card}>
      <div className="flex flex-wrap gap-2">
        {names.map((n) => (
          <button key={n.slug} type="button" onClick={() => setSlug(n.slug)} className={`rounded-full border px-3.5 py-1.5 text-[13.5px] font-semibold transition-colors ${slug === n.slug ? "border-navy bg-navy text-white" : "border-line text-ink hover:border-navy"}`}>
            {n.name}
          </button>
        ))}
      </div>
      <p className="mt-3 text-[12.5px] text-muted">Changes to every product are saved together.</p>

      <div className="mt-6 space-y-6">
        <Area label="One-line summary" value={p.summary} onChange={(x) => set({ summary: x })} rows={2} />
        <Area label="Description" value={p.description} onChange={(x) => set({ description: x })} rows={4} />
        <LineList label="Highlights (the ticked list)" items={p.highlights} onChange={(x) => set({ highlights: x })} max={8} />
        <LineList label="Made for (who uses it)" items={p.audience} onChange={(x) => set({ audience: x })} max={8} />
        <div>
          <p className="text-[13.5px] font-semibold text-ink">Features</p>
          <ul className="mt-1.5 space-y-3">
            {p.features.map((f, i) => (
              <li key={i} className="rounded-xl border border-line bg-mist p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-1 space-y-3">
                    <Field label="Title" value={f.title} onChange={(x) => set({ features: p.features.map((y, j) => (j === i ? { ...y, title: x } : y)) })} />
                    <Area label="Text" value={f.text} onChange={(x) => set({ features: p.features.map((y, j) => (j === i ? { ...y, text: x } : y)) })} rows={2} />
                  </div>
                  <RowTools index={i} count={p.features.length} onMove={(by) => set({ features: move(p.features, i, by) })} onRemove={() => set({ features: p.features.filter((_, j) => j !== i) })} />
                </div>
              </li>
            ))}
          </ul>
          {p.features.length < 9 && (
            <button type="button" className={`${smallBtn} mt-2`} onClick={() => set({ features: [...p.features, { title: "", text: "" }] })}><Plus className="size-3.5" /> Add feature</button>
          )}
        </div>
      </div>
      {bar}
    </div>
  );
}

export function ServicesEditor({ initial, names }: { initial: Record<string, ServiceEdit>; names: { id: string; name: string }[] }) {
  const { value: all, update, bar } = useSection("services", initial);
  const [id, setId] = useState(names[0]?.id ?? "");
  const s = all[id];
  const set = (patch: Partial<ServiceEdit>) => update({ ...all, [id]: { ...s, ...patch } });
  if (!s) return null;
  return (
    <div className={card}>
      <div className="flex flex-wrap gap-2">
        {names.map((n) => (
          <button key={n.id} type="button" onClick={() => setId(n.id)} className={`rounded-full border px-3.5 py-1.5 text-[13.5px] font-semibold transition-colors ${id === n.id ? "border-navy bg-navy text-white" : "border-line text-ink hover:border-navy"}`}>
            {n.name}
          </button>
        ))}
      </div>
      <p className="mt-3 text-[12.5px] text-muted">Changes to every service are saved together.</p>
      <div className="mt-6 space-y-6">
        <Area label="Summary" value={s.summary} onChange={(x) => set({ summary: x })} rows={3} />
        <LineList label="What's included" items={s.points} onChange={(x) => set({ points: x })} max={8} />
      </div>
      {bar}
    </div>
  );
}

export function TestimonialsEditor({ initial }: { initial: Testimonial[] }) {
  const { value: rows, update, bar } = useSection("testimonials", initial);
  const set = (i: number, patch: Partial<Testimonial>) => update(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  return (
    <div className={card}>
      <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-[13.5px] text-amber-900">
        Only publish reviews your clients have agreed to share, with their real name and role.
      </p>
      <ul className="mt-5 space-y-4">
        {rows.map((r, i) => (
          <li key={i} className="rounded-xl border border-line bg-mist p-4">
            <div className="flex items-start gap-3">
              <div className="flex-1 space-y-3">
                <Area label="What they said" value={r.quote} onChange={(x) => set(i, { quote: x })} rows={3} />
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Name" value={r.name} onChange={(x) => set(i, { name: x })} />
                  <Field label="Role and company" value={r.role} onChange={(x) => set(i, { role: x })} />
                </div>
              </div>
              <RowTools index={i} count={rows.length} onMove={(by) => update(move(rows, i, by))} onRemove={() => update(rows.filter((_, j) => j !== i))} />
            </div>
          </li>
        ))}
      </ul>
      {rows.length < 9 && (
        <button type="button" className={`${smallBtn} mt-3`} onClick={() => update([...rows, { quote: "", name: "", role: "" }])}><Plus className="size-3.5" /> Add review</button>
      )}
      {bar}
    </div>
  );
}

export function FaqsEditor({ initial }: { initial: Faq[] }) {
  const { value: rows, update, bar } = useSection("faqs", initial);
  const set = (i: number, patch: Partial<Faq>) => update(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  return (
    <div className={card}>
      <p className="text-[14px] text-muted">Questions and answers shown on the contact page.</p>
      <ul className="mt-5 space-y-4">
        {rows.map((r, i) => (
          <li key={i} className="rounded-xl border border-line bg-mist p-4">
            <div className="flex items-start gap-3">
              <div className="flex-1 space-y-3">
                <Field label="Question" value={r.q} onChange={(x) => set(i, { q: x })} />
                <Area label="Answer" value={r.a} onChange={(x) => set(i, { a: x })} rows={3} />
              </div>
              <RowTools index={i} count={rows.length} onMove={(by) => update(move(rows, i, by))} onRemove={() => update(rows.filter((_, j) => j !== i))} />
            </div>
          </li>
        ))}
      </ul>
      {rows.length < 15 && (
        <button type="button" className={`${smallBtn} mt-3`} onClick={() => update([...rows, { q: "", a: "" }])}><Plus className="size-3.5" /> Add question</button>
      )}
      {bar}
    </div>
  );
}
