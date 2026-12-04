import type { Metadata } from "next";
import Image from "next/image";
import { CircleCheck } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { RevealController } from "@/components/motion/RevealController";
import { reveal } from "@/components/motion/reveal";
import { Button, SectionHeading } from "@/components/ui";
import { photos, process, whyUs } from "@/content/site";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software, AI & automation, cloud & managed IT, cybersecurity, websites & SEO and digital marketing from SuperLink IT Services, Bengaluru.",
};

const servicePhotos: Record<string, string> = {
  software: photos.officeTeam,
  ai: photos.meeting,
  cloud: photos.serverRack,
  security: photos.building,
  web: photos.heroTeam,
  marketing: photos.retail,
};

export default async function ServicesPage() {
  const { services } = await getContent();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        label="Our services"
        title={<>End-to-end technology <span className="text-navy">from one trusted partner.</span></>}
        text="We design, build, secure and support the technology your business runs on, from custom software and AI to cloud, security and marketing."
      >
        <ul className="flex flex-wrap gap-2.5">
          {services.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[14px] font-medium text-ink shadow-sm transition-colors hover:border-navy hover:text-navy">
                <Icon name={s.icon} className="size-4 text-navy" />{s.short}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      {/* One block per service */}
      <div className="py-12 lg:py-16">
        {services.map((s, i) => (
          <section key={s.id} id={s.id} className="scroll-mt-28 py-10 lg:py-14">
            <div className={`container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(11,21,51,.4)]" {...reveal(i % 2 ? "mask-right" : "mask-left")}>
                <Image src={servicePhotos[s.id]} alt="" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
                <span className="absolute left-5 top-5 grid size-14 place-items-center rounded-xl bg-white text-navy shadow-lg"><Icon name={s.icon} className="size-7" /></span>
              </div>
              <div>
                <p className="label flex items-center gap-3" {...reveal("fade")}>
                  <span className="font-heading text-green">{String(i + 1).padStart(2, "0")}</span>
                  <span className="h-px w-8 bg-green" aria-hidden />
                  {s.short}
                </p>
                <h2 className="mt-4 text-[32px] font-bold leading-[1.15] sm:text-[40px]" {...reveal("rise")}>{s.name}</h2>
                <p className="mt-4 text-[17px] leading-relaxed" {...reveal("up")}>{s.summary}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex gap-3 rounded-xl border border-line bg-white p-4 text-[15px] font-medium text-ink shadow-[0_10px_26px_-14px_rgba(11,21,51,.18)]" {...reveal(i % 2 ? "left" : "right")}>
                      <CircleCheck className="mt-0.5 size-[18px] shrink-0 text-green" aria-hidden />{pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-8" {...reveal("up")}><Button href="/contact" variant="outline">Talk to us about {s.short}</Button></div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Process */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading center label="How we work" title="A clear path from first call to launch" />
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
          <SectionHeading label="Why SuperLink" title="One team, from first idea to 24x7 support" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((w) => (
              <div key={w.title} className="rounded-2xl border border-line bg-white p-7 shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)]" {...reveal("scale")}>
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
