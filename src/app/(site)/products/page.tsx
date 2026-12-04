import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { RevealController } from "@/components/motion/RevealController";
import { reveal } from "@/components/motion/reveal";
import { Button, SectionHeading } from "@/components/ui";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Ready-to-use software built by SuperLink: MediSync AI for hospitals, EduSync AI for schools, ISP Flow CRM, MIRAI CRM, Project Management System, AssetFlow and Smart POS.",
};

const promises = [
  { title: "Built in-house", text: "Designed and engineered by our own team in Bengaluru." },
  { title: "Shaped to you", text: "Fields, roles, reports and workflows adapted to how you work." },
  { title: "Web & mobile", text: "Use it on the web, and on Android and iOS where it matters." },
  { title: "Supported 24x7", text: "Setup, training and support from the people who built it." },
];

export default async function ProductsPage() {
  const { products } = await getContent();
  const featured = products.find((p) => p.featured)!;
  const others = products.filter((p) => !p.featured);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Products" }]}
        label="Our products"
        title={<>Ready-to-use software, <span className="text-navy">built for your industry.</span></>}
        text="Seven platforms we designed and engineered ourselves. Set up quickly, shaped to your workflow and supported by the team that built them."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Book a free demo</Button>
          <Button href="#all-products" variant="outline">See all products</Button>
        </div>
      </PageHero>

      {/* Featured */}
      <section className="py-20 lg:py-28" id="all-products">
        <div className="container-x">
          <Link
            href={`/products/${featured.slug}`}
            className="group grid overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)] transition-shadow duration-300 hover:shadow-[0_30px_60px_-30px_rgba(11,21,51,.35)] lg:grid-cols-2"
            {...reveal("scale")}
          >
            <div className="relative min-h-[300px] overflow-hidden" {...reveal("mask-left")}>
              <Image src={featured.image!} alt="Doctor using MediSync AI" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              {featured.stat && (
                <div className="absolute bottom-5 left-5 rounded-xl bg-white/95 px-5 py-4 shadow-lg backdrop-blur">
                  <p className="font-heading text-[28px] font-extrabold leading-none text-navy">{featured.stat.value}</p>
                  <p className="mt-1 text-[13px]">{featured.stat.label}</p>
                </div>
              )}
            </div>
            <div className="flex flex-col p-8 sm:p-12">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-lg bg-navy text-white"><Icon name={featured.icon} className="size-[22px]" /></span>
                <span className="rounded-full bg-green-50 px-3 py-1 text-[12.5px] font-semibold text-[#2f7d0e]">Flagship · {featured.category}</span>
              </div>
              <h2 className="mt-6 text-[34px] font-extrabold">{featured.name}</h2>
              <p className="mt-3 text-[16.5px] leading-relaxed">{featured.description}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {featured.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-[14.5px] text-ink"><CircleCheck className="mt-0.5 size-[18px] shrink-0 text-green" aria-hidden />{h}</li>
                ))}
              </ul>
              <span className="mt-8 inline-flex items-center gap-1.5 font-semibold text-navy">
                Explore {featured.name} <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </span>
            </div>
          </Link>

          {/* All other products */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(11,21,51,.35)]"
                {...reveal("up")}
              >
                {p.image && (
                  <div className="relative aspect-[16/9] overflow-hidden" {...reveal("mask-up")}>
                    <Image src={p.image} alt="" fill sizes="(min-width:1024px) 380px, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-lg bg-navy-50 text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white"><Icon name={p.icon} className="size-5" /></span>
                    <span className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-muted">{p.category}</span>
                  </div>
                  <h3 className="mt-5 text-[22px] font-bold">{p.name}</h3>
                  <p className="mt-2.5 flex-1 text-[15px] leading-relaxed">{p.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-navy">
                    View product <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why our products */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading center label="Why our products" title="Software that fits, from people who stay" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p, i) => (
              <div key={p.title} className="rounded-2xl border border-line bg-white p-7 shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)]" {...reveal("scale")}>
                <span className="font-heading text-[15px] font-bold text-green">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-[19px] font-bold">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Not sure which product fits?" text="Tell us how your business runs today and we will recommend the right platform, or build exactly what you need." />
      <RevealController />
    </>
  );
}
