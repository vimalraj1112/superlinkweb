import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icon";
import CtaBand from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { RevealController } from "@/components/motion/RevealController";
import { reveal } from "@/components/motion/reveal";
import { Button, SectionHeading } from "@/components/ui";
import { process, whatsappIntegration, whyUs } from "@/content/site";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software and mobile apps, AI and automation, WhatsApp Business integration, cloud and managed IT, cybersecurity, websites and SEO, and digital marketing from SuperLink IT Services, Bengaluru.",
};

export default async function ServicesPage() {
  const { company, services } = await getContent();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        label="Our services"
        title={<>All your technology needs, <span className="text-navy">from one team.</span></>}
        text="We build, run, secure and market the technology your business depends on: custom software and apps, AI and WhatsApp integration, cloud, cybersecurity, websites and digital marketing."
      >
        <ul className="flex flex-wrap gap-2.5">
          {services.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[14px] font-medium text-ink shadow-sm transition-colors hover:border-navy hover:text-navy">
                <Icon name={s.icon} className="size-4 text-navy" />{s.short}
              </a>
            </li>
          ))}
          <li>
            <a href="#whatsapp" className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[14px] font-medium text-ink shadow-sm transition-colors hover:border-navy hover:text-navy">
              <WhatsAppIcon className="size-4 text-[#25D366]" />WhatsApp Integration
            </a>
          </li>
        </ul>
      </PageHero>

      {/* One block per service */}
      <div className="py-12 lg:py-16">
        {services.map((s, i) => (
          <Fragment key={s.id}>
          <section id={s.id} className="scroll-mt-28 py-10 lg:py-14">
            <div className={`container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl media-frame" {...reveal(i % 2 ? "mask-right" : "mask-left")}>
                <Image src={s.image} alt="" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
                <span className="absolute left-5 top-5 grid size-14 place-items-center rounded-xl border-2 border-ink bg-white text-navy shadow-hard-xs"><Icon name={s.icon} className="size-7" /></span>
              </div>
              <div>
                <p className="label flex items-center gap-3" data-rail={s.short} {...reveal("fade")}>
                  <span className="font-heading text-green">{String(i + 1).padStart(2, "0")}</span>
                  <span className="h-px w-8 bg-green" aria-hidden />
                  {s.short}
                </p>
                <h2 className="mt-4 text-[32px] font-bold leading-[1.15] sm:text-[40px]" {...reveal("rise")}>{s.name}</h2>
                <p className="mt-4 text-[17px] leading-relaxed" {...reveal("up")}>{s.summary}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {s.points.map((pt) => (
                    <li key={pt} className="card-sm flex gap-3 p-4 text-[15px] font-medium text-ink" {...reveal(i % 2 ? "left" : "right")}>
                      <CircleCheck className="mt-0.5 size-[18px] shrink-0 text-green" aria-hidden />{pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-8" {...reveal("up")}><Button href="/contact" variant="outline">Talk to us about {s.short}</Button></div>
              </div>
            </div>
          </section>

          {/* WhatsApp Business Integration sits with AI & Automation */}
          {s.id === "ai" && (
            <section id="whatsapp" className="scroll-mt-28 py-10 lg:py-14">
              <div className="container-x">
                <div className="card p-8 sm:p-12">
                  <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
                    <div>
                      <p className="label flex items-center gap-3" data-rail="WhatsApp" {...reveal("fade")}>
                        <span className="grid size-8 place-items-center rounded-lg bg-[#25D366] text-white"><WhatsAppIcon className="size-4" /></span>
                        Part of AI &amp; Automation
                      </p>
                      <h2 className="mt-4 text-[30px] font-bold leading-[1.15] sm:text-[36px]" {...reveal("rise")}>{whatsappIntegration.title}</h2>
                      <p className="mt-4 text-[17px] leading-relaxed" {...reveal("up")}>{whatsappIntegration.text}</p>
                      <div className="mt-8 flex flex-wrap gap-3" {...reveal("up")}>
                        <Button href="/contact">Talk to us about WhatsApp</Button>
                        <Button href={company.whatsappHref} variant="outline" external>Message us on WhatsApp</Button>
                      </div>
                    </div>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {whatsappIntegration.points.map((pt) => (
                        <li key={pt.title} className="card-sm p-5" {...reveal("right")}>
                          <span className="flex gap-2.5 font-heading text-[16px] font-bold text-ink">
                            <CircleCheck className="mt-0.5 size-[18px] shrink-0 text-green" aria-hidden />{pt.title}
                          </span>
                          <span className="mt-1.5 block pl-[28px] text-[14.5px] leading-relaxed">{pt.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          )}
          </Fragment>
        ))}
      </div>

      {/* Process */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading center label="How we work" title="From first call to go-live, step by step" />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
            <span className="absolute left-[10%] right-[10%] top-6 hidden h-px origin-left bg-linear-to-r from-navy/40 via-green/50 to-navy/40 md:block" {...reveal("draw")} aria-hidden />
            {process.map((step, i) => (
              <li key={step.name} className="relative text-center" {...reveal("up")}>
                <span className="relative mx-auto grid size-12 place-items-center rounded-full border border-line bg-white font-heading text-[15px] font-bold text-navy shadow-[0_0_0_8px_#f6f8fb]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-[19px] font-bold">{step.name}</h3>
                <p className="mx-auto mt-2 max-w-[220px] text-[14.5px] leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why us */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading label="Why SuperLink" title="One team, from the first idea to 24x7 support" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((w) => (
              <div key={w.title} className="card p-7" {...reveal("scale")}>
                <span className="block h-1 w-10 rounded-full bg-linear-to-r from-navy to-green" aria-hidden />
                <h3 className="mt-6 text-[19px] font-bold">{w.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
      <RevealController />
    </>
  );
}
