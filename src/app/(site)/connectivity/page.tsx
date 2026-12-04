import type { Metadata } from "next";
import Image from "next/image";
import { CircleCheck } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { CountUp } from "@/components/motion/CountUp";
import { RevealController } from "@/components/motion/RevealController";
import { reveal } from "@/components/motion/reveal";
import { Button, SectionHeading } from "@/components/ui";
import { connectivity, connectivityPoints, connectivitySteps, photos } from "@/content/site";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Connectivity",
  description:
    "Lease line (ILL), broadband & fiber, SD-WAN and multi-site connectivity across India, installed and supported by SuperLink's own field engineers.",
};

export default async function ConnectivityPage() {
  const { stats } = await getContent();
  return (
    <>
      <PageHero
        crumbs={[{ label: "Connectivity" }]}
        label="Enterprise connectivity"
        title={<>Networks your business <span className="text-navy">can rely on.</span></>}
        text="Lease line, fiber and SD-WAN across all your branches, installed and maintained by our own PAN-India field team, with 24x7 monitoring."
        image={photos.fiber}
        imageAlt="Fiber optic network cables"
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Check feasibility</Button>
          <Button href="#solutions" variant="outline">Our solutions</Button>
        </div>
      </PageHero>

      {/* Numbers */}
      <section className="border-b border-line bg-white">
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

      {/* Solutions */}
      <section id="solutions" className="scroll-mt-28 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading center label="Solutions" title="Every link your business needs" text="From a single office to hundreds of sites, we plan, install and support it all." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {connectivity.map((c) => (
              <div key={c.name} className="group rounded-2xl border border-line bg-white p-8 shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(11,21,51,.35)]" {...reveal("scale")}>
                <span className="grid size-12 place-items-center rounded-lg bg-navy text-white"><Icon name={c.icon} className="size-6" /></span>
                <h3 className="mt-6 text-[20px] font-bold">{c.name}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed">{c.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Field team */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(11,21,51,.4)]" {...reveal("mask-up")}>
              <Image src={photos.fieldEngineer} alt="SuperLink field engineer installing network cabling" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
            </div>
            <div {...reveal("up", 0.5)} className="absolute -bottom-6 -right-2 rounded-xl border border-line bg-white px-6 py-5 shadow-[0_24px_48px_-20px_rgba(11,21,51,.35)] sm:-right-6">
              <p className="font-heading text-[30px] font-extrabold leading-none text-navy">24x7</p>
              <p className="mt-1.5 text-[13.5px]">Monitoring & support</p>
            </div>
          </div>
          <div>
            <SectionHeading label="Our field team" title="Installed and supported by our own engineers" text="No hand-offs between vendors. The same team that installs your links watches over them and fixes them fast." />
            <ul className="mt-9 space-y-4">
              {connectivityPoints.map((pt) => (
                <li key={pt} className="flex gap-3 rounded-xl border border-line bg-white p-5 text-[15.5px] font-medium text-ink shadow-[0_10px_26px_-14px_rgba(11,21,51,.18)]" {...reveal("right")}>
                  <CircleCheck className="mt-0.5 size-5 shrink-0 text-green" aria-hidden />{pt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading center label="How it works" title="From survey to a live, monitored link" />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            <span className="absolute left-[12%] right-[12%] top-6 hidden h-px origin-left bg-linear-to-r from-navy/40 via-green/50 to-navy/40 md:block" {...reveal("draw")} aria-hidden />
            {connectivitySteps.map((step, i) => (
              <li key={step.name} className="relative text-center" {...reveal("up")}>
                <span className="relative mx-auto grid size-12 place-items-center rounded-full border border-line bg-white font-heading text-[15px] font-bold text-navy shadow-[0_0_0_8px_#fff]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-[19px] font-bold">{step.name}</h3>
                <p className="mx-auto mt-2 max-w-[240px] text-[14.5px] leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand kicker="Free feasibility check" title="Connecting a new branch or many sites?" text="Share your locations and bandwidth needs. We will check feasibility and come back with a clear plan." />
      <RevealController />
    </>
  );
}
