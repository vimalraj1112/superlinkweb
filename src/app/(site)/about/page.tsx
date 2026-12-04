import type { Metadata } from "next";
import Image from "next/image";
import { Mail } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import { WhatsAppIcon } from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { CountUp } from "@/components/motion/CountUp";
import { RevealController } from "@/components/motion/RevealController";
import { reveal } from "@/components/motion/reveal";
import { Button, SectionHeading } from "@/components/ui";
import { photos, values, whyUs } from "@/content/site";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "SuperLink IT Services Pvt. Ltd. is a Bengaluru technology company building AI-powered software, IT infrastructure and enterprise connectivity for growing businesses across India.",
};

const roles = ["Software developers", "Network & field engineers", "Cloud & security engineers", "Digital marketing specialists"];

export default async function AboutPage() {
  const { company, stats } = await getContent();
  return (
    <>
      <PageHero
        crumbs={[{ label: "About" }]}
        label="About SuperLink"
        title={<>We build the technology <span className="text-navy">growing businesses run on.</span></>}
        text="SuperLink IT Services is a Bengaluru technology company. We build AI-powered software, run secure IT infrastructure and connect businesses across India."
        image={photos.officeTeam}
        imageAlt="The SuperLink team at work"
      />

      {/* Story */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <SectionHeading label="Our story" title="Key to Smartest Network" />
          <div className="space-y-5 text-[17px] leading-relaxed">
            <p {...reveal("up")}>
              SuperLink started in {company.founded} in Whitefield, Bengaluru, with a simple goal: give growing businesses the
              same reliable technology that large companies enjoy, without the complexity.
            </p>
            <p {...reveal("up")}>
              We began by connecting offices and branches across India with lease lines, fiber and SD-WAN, backed by our own
              field engineers. Working closely with hospitals, schools, ISPs and retailers, we saw how much time they lost to
              paper, spreadsheets and disconnected tools.
            </p>
            <p {...reveal("up")}>
              So we started building software. Today we offer seven ready-to-use platforms, including MediSync AI for
              healthcare and EduSync AI for education, alongside custom software, AI, cloud, cybersecurity and digital
              marketing. All from one team that stays with you long after launch.
            </p>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="border-y border-line bg-mist">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`px-2 py-10 sm:px-8 ${i % 2 ? "border-l border-line" : ""} ${i === 2 ? "lg:border-l" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`} {...reveal("up")}>
              <p className="font-heading text-[40px] font-extrabold leading-none text-navy sm:text-[48px]">
                <CountUp value={String(s.value)} /><span className="text-green">{s.suffix}</span>
              </p>
              <p className="mt-3 text-[15px]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading center label="What we believe" title="The way we work" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <div key={v.title} className="rounded-2xl border border-line bg-white p-7 shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)]" {...reveal("scale")}>
                <span className="font-heading text-[15px] font-bold text-green">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-[19px] font-bold">{v.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us with photo */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/3.2] overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(11,21,51,.4)]" {...reveal("mask-up")}>
            <Image src={photos.meeting} alt="SuperLink team planning a client project" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
          </div>
          <div>
            <SectionHeading label="Why SuperLink" title="One partner, end to end" />
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {whyUs.map((w) => (
                <div key={w.title} className="rounded-xl border border-line bg-white p-5 shadow-[0_10px_26px_-14px_rgba(11,21,51,.18)]" {...reveal("right")}>
                  <h3 className="text-[16.5px] font-bold">{w.title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed">{w.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Careers */}
      <section id="careers" className="scroll-mt-28 py-20 lg:py-28">
        <div className="container-x">
          <div className="grid gap-12 rounded-2xl border border-line bg-white p-8 shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)] sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-center" {...reveal("up")}>
            <div>
              <p className="label flex items-center gap-3"><span className="h-px w-8 bg-green" aria-hidden />Careers</p>
              <h2 className="mt-4 text-[32px] font-bold leading-[1.15] sm:text-[40px]">Grow with SuperLink</h2>
              <p className="mt-5 text-[17px] leading-relaxed">
                We are a growing team in Bengaluru and always happy to meet people who love building, fixing and improving
                technology. Send us your CV and tell us what you would like to work on.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={`mailto:${company.email}?subject=Career%20enquiry`} external>
                  <Mail className="size-4" aria-hidden /> Email your CV
                </Button>
                <Button href={company.whatsappHref} variant="outline" external>
                  <WhatsAppIcon className="size-4" /> WhatsApp us
                </Button>
              </div>
            </div>
            <ul className="grid gap-3">
              {roles.map((r) => (
                <li key={r} className="flex items-center justify-between rounded-xl border border-line bg-mist px-5 py-4 font-medium text-ink" {...reveal("right")}>
                  {r}
                  <span className="text-[13px] font-semibold text-green">We&apos;re interested</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
      <RevealController />
    </>
  );
}
