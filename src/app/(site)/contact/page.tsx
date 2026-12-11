import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, Plus } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { WhatsAppIcon } from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { RevealController } from "@/components/motion/RevealController";
import { reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Book a free demo or consultation with SuperLink IT Services. Call, WhatsApp or email us, or visit our office in Whitefield, Bengaluru.",
};

export default async function ContactPage() {
  const { company, faqs, enquiryTopics } = await getContent();
  const ways = [
  { icon: Phone, label: "Call us", value: company.phone, href: company.phoneHref },
  { icon: WhatsAppIcon, label: "WhatsApp", value: company.whatsapp, href: company.whatsappHref, external: true },
  { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact" }]}
        label="Contact us"
        title={<>Let&apos;s talk about <span className="text-navy">your business.</span></>}
        text="Book a free demo or a 30-minute consultation. Tell us what you need, and we will reply with a clear next step."
      />

      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-14" data-rail="Talk to us">
          {/* Ways to reach us */}
          <div className="space-y-4">
            {ways.map((w) => (
              <a
                key={w.label}
                href={w.href}
                {...(w.external ? { target: "_blank", rel: "noopener" } : {})}
                className="card card-lift group flex items-center gap-4 p-6"
                {...reveal("left")}
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-white"><w.icon className="size-5" /></span>
                <span>
                  <span className="block text-[13px] font-semibold uppercase tracking-[0.1em] text-muted">{w.label}</span>
                  <span className="mt-0.5 block text-[17px] font-semibold text-ink group-hover:text-navy">{w.value}</span>
                </span>
              </a>
            ))}
            <div className="card flex gap-4 p-6" {...reveal("left")}>
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy"><MapPin className="size-5" /></span>
              <span>
                <span className="block text-[13px] font-semibold uppercase tracking-[0.1em] text-muted">Office</span>
                <span className="mt-1 block text-[15.5px] leading-relaxed text-ink">{company.address}</span>
              </span>
            </div>
            <div className="card flex gap-4 p-6" {...reveal("left")}>
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy"><Clock className="size-5" /></span>
              <span>
                <span className="block text-[13px] font-semibold uppercase tracking-[0.1em] text-muted">Support</span>
                <span className="mt-1 block text-[15.5px] leading-relaxed text-ink">24x7 support for existing clients. New enquiries are answered on working days.</span>
              </span>
            </div>
          </div>

          <div {...reveal("up")}>
            <EnquiryForm whatsappNumber={company.whatsappNumber} enquiryTopics={enquiryTopics} />
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16 lg:pb-24">
        <div className="container-x" data-rail="Visit us">
          <div className="card overflow-hidden" {...reveal("mask-up")}>
            <iframe
              title="SuperLink IT Services office on Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&output=embed`}
              className="block h-[380px] w-full lg:h-[440px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading label="FAQ" title="Frequently asked questions" text="Can't find your answer? Call or WhatsApp us. We are happy to help." />
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="card-sm group" {...reveal("up")}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-heading text-[17px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <Plus className="size-5 shrink-0 text-navy transition-transform duration-300 group-open:rotate-45" aria-hidden />
                </summary>
                <p className="-mt-2 px-6 pb-6 text-[15.5px] leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <RevealController />
    </>
  );
}
