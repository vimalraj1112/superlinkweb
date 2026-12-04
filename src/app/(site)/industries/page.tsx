import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { RevealController } from "@/components/motion/RevealController";
import { reveal } from "@/components/motion/reveal";
import { industries, industryDetails, photos } from "@/content/site";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Software and IT for healthcare, education, retail & hospitality, ISPs & telecom, multi-branch enterprises and IT operations, from SuperLink IT Services.",
};

/** Photos for the industries that have none in the shared list. */
const fallbackPhotos: Record<string, string> = {
  "ISPs & Telecom": photos.ispTechnician,
  "Multi-branch Enterprises": photos.building,
  "IT Operations": photos.serverRack,
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Industries" }]}
        label="Industries"
        title={<>Built for the way <span className="text-navy">your sector works.</span></>}
        text="Every industry runs differently. Our products and services are shaped around the daily work of each one, so your team gets tools that fit from day one."
      />

      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-8 md:grid-cols-2">
          {industries.map((ind) => {
            const detail = industryDetails[ind.name];
            const img = ind.image ?? fallbackPhotos[ind.name];
            return (
              <article key={ind.name} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)] transition-shadow duration-300 hover:shadow-[0_30px_60px_-30px_rgba(11,21,51,.35)]" {...reveal("up")}>
                <div className="relative aspect-[16/8] overflow-hidden" {...reveal("mask-up")}>
                  {img && <Image src={img} alt={ind.name} fill sizes="(min-width:768px) 580px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />}
                  <span className="absolute left-5 top-5 grid size-12 place-items-center rounded-xl bg-white text-navy shadow-lg"><Icon name={ind.icon} className="size-6" /></span>
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <h2 className="text-[26px] font-bold">{ind.name}</h2>
                  <p className="mt-2 text-[15.5px]">{ind.summary}</p>
                  {detail && (
                    <ul className="mt-6 space-y-3">
                      {detail.needs.map((n) => (
                        <li key={n} className="flex gap-2.5 text-[15px] text-ink"><CircleCheck className="mt-0.5 size-[18px] shrink-0 text-green" aria-hidden />{n}</li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-8 flex flex-1 items-end justify-between gap-4 border-t border-line pt-6">
                    <span className="text-[14px]">
                      <span className="block text-[12.5px] font-semibold uppercase tracking-[0.1em] text-muted">Recommended</span>
                      <span className="font-semibold text-ink">{ind.solution}</span>
                    </span>
                    {detail && (
                      <Link href={detail.href} className="group/link inline-flex shrink-0 items-center gap-1.5 text-[14.5px] font-semibold text-navy">
                        Explore <ArrowRight className="size-4 transition-transform duration-300 group-hover/link:translate-x-1" aria-hidden />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBand title="Don't see your industry?" text="We build custom software for any business. Tell us how you work and we will show you what is possible." />
      <RevealController />
    </>
  );
}
