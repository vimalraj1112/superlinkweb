import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { products, services } from "@/content/site";
import { getContent } from "@/lib/content";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "./Icon";
import { Logo } from "./Header";
import { ReplayIntroButton } from "./Intro";

export default async function Footer() {
  const { company } = await getContent();
  return (
    <footer className="mt-auto border-t border-line bg-mist">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr] lg:gap-10">
        <div>
          <Logo />
          <p className="mt-5 max-w-[300px] text-[15px] leading-relaxed">
            {company.tagline}. Business software, custom apps, IT services and connectivity for growing businesses across India. Based in Whitefield, Bengaluru.
          </p>
          <div className="mt-6 flex gap-2.5">
            <a href={company.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="grid size-10 place-items-center rounded-lg border border-line bg-white text-ink transition-colors hover:border-navy hover:text-navy"><LinkedInIcon className="size-4" /></a>
            <a href={company.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="grid size-10 place-items-center rounded-lg border border-line bg-white text-ink transition-colors hover:border-navy hover:text-navy"><InstagramIcon className="size-[18px]" /></a>
            <a href={company.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="grid size-10 place-items-center rounded-lg border border-line bg-white text-ink transition-colors hover:border-navy hover:text-navy"><FacebookIcon className="size-[18px]" /></a>
          </div>
        </div>

        <FooterCol title="Products" links={products.map((p) => ({ label: p.name, href: `/products/${p.slug}` }))} />
        <FooterCol title="Services" links={[...services.map((s) => ({ label: s.short, href: `/services#${s.id}` })), { label: "WhatsApp Integration", href: "/services#whatsapp" }, { label: "Connectivity", href: "/connectivity" }]} />
        <FooterCol title="Company" links={[{ label: "About Us", href: "/about" }, { label: "Industries", href: "/industries" }, { label: "Careers", href: "/about#careers" }, { label: "Contact", href: "/contact" }]} />

        <div>
          <h3 className="font-heading text-[15px] font-bold text-ink">Contact</h3>
          <ul className="mt-5 space-y-4 text-[14.5px]">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-[18px] shrink-0 text-navy" aria-hidden /><span>{company.address}</span></li>
            <li className="flex gap-3"><Phone className="mt-0.5 size-[18px] shrink-0 text-navy" aria-hidden /><span><a href={company.phoneHref} className="hover:text-navy">{company.phone}</a><br /><a href={company.whatsappHref} className="hover:text-navy">{company.whatsapp} (WhatsApp)</a></span></li>
            <li className="flex gap-3"><Mail className="mt-0.5 size-[18px] shrink-0 text-navy" aria-hidden /><a href={`mailto:${company.email}`} className="hover:text-navy">{company.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-3 py-6 text-[13.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {company.name} All rights reserved. <span aria-hidden className="mx-1.5">·</span>
            <ReplayIntroButton />
          </p>
          <p>
            Designed &amp; Developed by{" "}
            <a href={company.developer.url} target="_blank" rel="noopener" className="font-semibold text-navy hover:underline">{company.developer.name}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="font-heading text-[15px] font-bold text-ink">{title}</h3>
      <ul className="mt-5 space-y-3 text-[14.5px]">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className="transition-colors hover:text-navy">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
