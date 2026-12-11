/**
 * Editable website content: what the admin panel can change, and the rules that
 * clean every saved value. Used both when saving (admin) and when reading
 * (website), so a bad or missing value always falls back to the default in
 * src/content/site.ts instead of breaking a page.
 *
 * Identity fields stay in code: slugs, product names, icons, photos and nav.
 */
import {
  company as baseCompany,
  faqs as baseFaqs,
  productDetails as baseDetails,
  products as baseProducts,
  services as baseServices,
  stats as baseStats,
  testimonials as baseTestimonials,
  type Product,
  type Service,
} from "@/content/site";

/* ---------- small cleaners ---------- */

const text = (v: unknown, fallback: string, max = 600) =>
  typeof v === "string" && v.trim() ? v.trim().slice(0, max) : fallback;

const list = (v: unknown, fallback: string[], maxItems = 12, max = 220) => {
  if (!Array.isArray(v)) return fallback;
  const out = v.filter((x): x is string => typeof x === "string" && !!x.trim()).map((x) => x.trim().slice(0, max)).slice(0, maxItems);
  return out.length ? out : fallback;
};

const httpsUrl = (v: unknown, fallback: string) =>
  typeof v === "string" && /^https:\/\/[^\s]+$/.test(v.trim()) ? v.trim().slice(0, 300) : fallback;

const records = <T>(v: unknown, fallback: T[], clean: (x: Record<string, unknown>) => T | null, maxItems = 20) => {
  if (!Array.isArray(v)) return fallback;
  const out = v
    .filter((x): x is Record<string, unknown> => !!x && typeof x === "object")
    .map(clean)
    .filter((x): x is T => x !== null)
    .slice(0, maxItems);
  return out.length ? out : fallback;
};

const asObject = (v: unknown): Record<string, unknown> => (v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {});

/** "+91 79758 24447" -> "917975824447" (adds 91 to a bare 10-digit Indian number). */
export const intlDigits = (phone: string) => {
  const d = phone.replace(/\D/g, "");
  return d.length === 10 ? `91${d}` : d;
};

/* ---------- sections ---------- */

export type CompanyEdit = {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  linkedin: string;
  instagram: string;
  facebook: string;
};

export function cleanCompany(v: unknown): CompanyEdit {
  const o = asObject(v);
  const phone = text(o.phone, baseCompany.phone, 30);
  const whatsapp = text(o.whatsapp, baseCompany.whatsapp, 30);
  const email = typeof o.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.email.trim()) ? o.email.trim() : baseCompany.email;
  return {
    phone: intlDigits(phone).length >= 10 ? phone : baseCompany.phone,
    whatsapp: intlDigits(whatsapp).length >= 10 ? whatsapp : baseCompany.whatsapp,
    email,
    address: text(o.address, baseCompany.address, 300),
    linkedin: httpsUrl(o.linkedin, baseCompany.linkedin),
    instagram: httpsUrl(o.instagram, baseCompany.instagram),
    facebook: httpsUrl(o.facebook, baseCompany.facebook),
  };
}

export type Stat = { value: number; suffix: string; label: string };

export function cleanStats(v: unknown): Stat[] {
  return records<Stat>(
    v,
    baseStats,
    (x) => {
      const value = Number(x.value);
      if (!Number.isFinite(value) || value < 0 || value > 10_000_000) return null;
      const label = text(x.label, "", 60);
      if (!label) return null;
      return { value: Math.round(value), suffix: typeof x.suffix === "string" ? x.suffix.trim().slice(0, 4) : "", label };
    },
    4,
  );
}

type Feature = { title: string; text: string };
export type ProductEdit = { summary: string; description: string; highlights: string[]; audience: string[]; features: Feature[] };

export function cleanProducts(v: unknown): Record<string, ProductEdit> {
  const o = asObject(v);
  const out: Record<string, ProductEdit> = {};
  for (const p of baseProducts) {
    const e = asObject(o[p.slug]);
    const d = baseDetails[p.slug];
    out[p.slug] = {
      summary: text(e.summary, p.summary, 220),
      description: text(e.description, p.description, 700),
      highlights: list(e.highlights, p.highlights, 8),
      audience: list(e.audience, d?.audience ?? [], 8, 60),
      features: records<Feature>(e.features, d?.features ?? [], (x) => {
        const title = text(x.title, "", 60);
        const body = text(x.text, "", 300);
        return title && body ? { title, text: body } : null;
      }, 9),
    };
  }
  return out;
}

export type ServiceEdit = { summary: string; points: string[] };

export function cleanServices(v: unknown): Record<string, ServiceEdit> {
  const o = asObject(v);
  const out: Record<string, ServiceEdit> = {};
  for (const s of baseServices) {
    const e = asObject(o[s.id]);
    out[s.id] = { summary: text(e.summary, s.summary, 220), points: list(e.points, s.points, 8) };
  }
  return out;
}

export type Testimonial = { quote: string; name: string; role: string };

export function cleanTestimonials(v: unknown): Testimonial[] {
  return records<Testimonial>(v, baseTestimonials, (x) => {
    const quote = text(x.quote, "", 400);
    const name = text(x.name, "", 80);
    return quote && name ? { quote, name, role: text(x.role, "", 100) } : null;
  }, 9);
}

export type Faq = { q: string; a: string };

export function cleanFaqs(v: unknown): Faq[] {
  return records<Faq>(v, baseFaqs, (x) => {
    const q = text(x.q, "", 200);
    const a = text(x.a, "", 800);
    return q && a ? { q, a } : null;
  }, 15);
}

/** Every editable section and its cleaner. */
export const sections = {
  company: cleanCompany,
  stats: cleanStats,
  products: cleanProducts,
  services: cleanServices,
  testimonials: cleanTestimonials,
  faqs: cleanFaqs,
} as const;

export type SectionKey = keyof typeof sections;
export const isSectionKey = (k: string): k is SectionKey => k in sections;

/* ---------- the merged content the website renders ---------- */

export function buildContent(saved: Record<string, unknown>) {
  const c = cleanCompany(saved.company);
  const p = cleanProducts(saved.products);
  const s = cleanServices(saved.services);
  const waNumber = intlDigits(c.whatsapp);

  const company = {
    ...baseCompany,
    ...c,
    phoneHref: `tel:+${intlDigits(c.phone)}`,
    whatsappNumber: waNumber,
    whatsappHref: `https://wa.me/${waNumber}?text=${encodeURIComponent("Hi SuperLink, I'd like to book a demo")}`,
    mapQuery: c.address === baseCompany.address ? baseCompany.mapQuery : c.address,
  };

  const products: Product[] = baseProducts.map((bp) => ({ ...bp, summary: p[bp.slug].summary, description: p[bp.slug].description, highlights: p[bp.slug].highlights }));
  const productDetails = Object.fromEntries(
    baseProducts.map((bp) => [
      bp.slug,
      {
        platforms: baseDetails[bp.slug]?.platforms ?? "",
        problem: baseDetails[bp.slug]?.problem ?? "",
        benefits: baseDetails[bp.slug]?.benefits ?? [],
        audience: p[bp.slug].audience,
        features: p[bp.slug].features,
      },
    ]),
  ) as typeof baseDetails;
  const services: Service[] = baseServices.map((bs) => ({ ...bs, summary: s[bs.id].summary, points: s[bs.id].points }));

  return {
    company,
    stats: cleanStats(saved.stats),
    products,
    productDetails,
    services,
    testimonials: cleanTestimonials(saved.testimonials),
    faqs: cleanFaqs(saved.faqs),
    enquiryTopics: [...products.map((x) => x.name), ...services.map((x) => x.short), "WhatsApp Business Integration", "Connectivity", "Something else"],
  };
}

export type SiteContent = ReturnType<typeof buildContent>;
