import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck, Quote } from "lucide-react";
import Hero from "@/components/home/Hero";
import { Icon } from "@/components/Icon";
import { CountUp } from "@/components/motion/CountUp";
import { RevealController } from "@/components/motion/RevealController";
import { reveal } from "@/components/motion/reveal";
import { Button, SectionHeading, TextLink } from "@/components/ui";
import { connectivity, industries, photos, process } from "@/content/site";
import { getContent } from "@/lib/content";

export default async function Home() {
  const { company, products, services, stats, testimonials } = await getContent();
  const featured = products.find((p) => p.featured)!;
  const others = products.filter((p) => !p.featured);

  return (
    <>
      <Hero />

      {/* STATS */}
      <section className="border-y border-line bg-white">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`px-2 py-10 sm:px-8 ${i % 2 ? "border-l border-line" : ""} ${i === 2 ? "lg:border-l" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`} {...reveal("up")}>
              <p className="font-heading text-[40px] font-extrabold leading-none text-navy sm:text-[48px]">
                <CountUp value={String(s.value)} />
                <span className="text-green">{s.suffix}</span>
              </p>
              <p className="mt-3 text-[15px]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT WE DO: endless strip */}
      <section aria-label="What we do" className="overflow-hidden border-b border-line bg-mist py-7">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {[...products.map((p) => p.name), ...services.map((sv) => sv.short), ...connectivity.slice(0, 3).map((c) => c.name)].map((item) => (
                <li key={item} className="flex items-center whitespace-nowrap font-heading text-[22px] font-bold tracking-[-0.01em] text-ink/80 sm:text-[26px]">
                  <span className="px-7">{item}</span>
                  <span className="text-[14px] text-green" aria-hidden>✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading label="Our products" title="Ready-to-use platforms, built for your industry" text="Software we designed and engineered ourselves. Set up quickly and shaped to the way your team works." />
            <div {...reveal("fade")}><TextLink href="/products">View all products</TextLink></div>
          </div>

          {/* featured */}
          <Link href={`/products/${featured.slug}`} className="group mt-14 grid overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)] transition-shadow duration-300 hover:shadow-[0_30px_60px_-30px_rgba(11,21,51,.35)] lg:grid-cols-2" {...reveal("scale")}>
            <div className="relative min-h-[280px] overflow-hidden" {...reveal("mask-left")}>
              <Image src={featured.image!} alt="Doctor using MediSync AI on a tablet" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
            <div className="flex flex-col p-8 sm:p-12">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-lg bg-navy text-white"><Icon name={featured.icon} className="size-[22px]" /></span>
                <span className="rounded-full bg-green-50 px-3 py-1 text-[12.5px] font-semibold text-[#2f7d0e]">Flagship · {featured.category}</span>
              </div>
              <h3 className="mt-6 text-[32px] font-extrabold">{featured.name}</h3>
              <p className="mt-3 text-[16.5px] leading-relaxed">{featured.description}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {featured.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-[14.5px] text-ink"><CircleCheck className="mt-0.5 size-[18px] shrink-0 text-green" aria-hidden />{h}</li>
                ))}
              </ul>
              <span className="mt-8 inline-flex items-center gap-1.5 font-semibold text-navy">
                Explore MediSync AI <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </span>
            </div>
          </Link>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="group flex flex-col rounded-2xl border border-line bg-white shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-navy/30 hover:shadow-[0_24px_48px_-28px_rgba(11,21,51,.35)]" {...reveal("up")}>
                <span className="grid size-11 place-items-center rounded-lg bg-navy-50 text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white"><Icon name={p.icon} className="size-[22px]" /></span>
                <p className="mt-6 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-muted">{p.category}</p>
                <h3 className="mt-1.5 text-[21px] font-bold">{p.name}</h3>
                <p className="mt-2.5 flex-1 text-[15px] leading-relaxed">{p.summary}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-navy">
                  Learn more <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-mist py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading center label="Our services" title="End-to-end technology from one trusted partner" text="We design, build, secure and support the technology your business runs on." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Link key={s.id} href={`/services#${s.id}`} className="group rounded-2xl border border-line bg-white shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgba(11,21,51,.35)]" {...reveal("scale")}>
                <div className="flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-lg bg-navy text-white"><Icon name={s.icon} className="size-6" /></span>
                  <span className="font-heading text-[15px] font-bold text-line">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-7 text-[20px] font-bold leading-snug">{s.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed">{s.summary}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-navy">
                  Learn more <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONNECTIVITY */}
      <section className="py-24 lg:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-2xl" {...reveal("mask-up")}>
              <Image src={photos.fieldEngineer} alt="SuperLink field engineer installing network cabling" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
            </div>
            <div {...reveal("up", 0.5)} className="absolute -bottom-6 -right-2 rounded-xl border border-line bg-white px-6 py-5 shadow-[0_24px_48px_-20px_rgba(11,21,51,.35)] sm:-right-6">
              <p className="font-heading text-[30px] font-extrabold leading-none text-navy">2,000+</p>
              <p className="mt-1.5 text-[13.5px]">Links delivered across India</p>
            </div>
          </div>
          <div>
            <SectionHeading label="Connectivity" title="Enterprise networks your business can rely on" text="Lease line, fiber and SD-WAN across all your branches, installed and maintained by our own PAN-India field team with 24x7 monitoring." />
            <ul className="mt-9 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {connectivity.map((c) => (
                <li key={c.name} className="flex gap-3" {...reveal("right")}>
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-navy-50 text-navy"><Icon name={c.icon} className="size-5" /></span>
                  <span>
                    <span className="block font-heading text-[15.5px] font-bold text-ink">{c.name}</span>
                    <span className="block text-[14px] leading-snug">{c.summary}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-10" {...reveal("up")}><Button href="/connectivity" variant="outline">Explore connectivity</Button></div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="bg-mist py-24 lg:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading label="Industries" title="Built for the way your sector works" />
            <div {...reveal("fade")}><TextLink href="/industries">All industries</TextLink></div>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {industries.filter((i) => i.image).map((ind) => (
              <Link key={ind.name} href="/industries" className="group overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)]" {...reveal("up")}>
                <div className="relative aspect-[16/10] overflow-hidden" {...reveal("mask-up")}>
                  <Image src={ind.image!} alt={ind.name} fill sizes="(min-width:768px) 380px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
                <div className="p-7">
                  <h3 className="text-[20px] font-bold">{ind.name}</h3>
                  <p className="mt-2 text-[15px]">{ind.summary}</p>
                  <p className="mt-4 text-[14px] font-semibold text-navy">{ind.solution} →</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {industries.filter((i) => !i.image).map((ind) => (
              <Link key={ind.name} href="/industries" className="flex gap-4 rounded-2xl border border-line bg-white shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)] p-6 transition-colors hover:border-navy/30" {...reveal("up")}>
                <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-navy-50 text-navy"><Icon name={ind.icon} className="size-[22px]" /></span>
                <span>
                  <span className="block font-heading text-[17px] font-bold text-ink">{ind.name}</span>
                  <span className="mt-1 block text-[14.5px]">{ind.summary}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading center label="How we work" title="A clear path from first call to launch" />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
            <span className="absolute left-[10%] right-[10%] top-6 hidden h-px origin-left bg-linear-to-r from-navy/40 via-green/50 to-navy/40 md:block" {...reveal("draw")} aria-hidden />
            {process.map((step, i) => (
              <li key={step.name} className="relative text-center" {...reveal("up")}>
                <span className="relative mx-auto grid size-12 place-items-center rounded-full border border-line bg-white font-heading text-[15px] font-bold text-navy shadow-[0_0_0_8px_#fff]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-[19px] font-bold">{step.name}</h3>
                <p className="mx-auto mt-2 max-w-[220px] text-[14.5px] leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-t border-line py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading label="Client voices" title="Trusted by growing businesses" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="flex flex-col rounded-2xl border border-line bg-white shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)] p-8" {...reveal("up")}>
                <Quote className="size-8 text-navy/20" aria-hidden />
                <blockquote className="mt-5 flex-1 text-[16.5px] leading-relaxed text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                  <span className="grid size-11 place-items-center rounded-full bg-navy-50 font-heading text-[15px] font-bold text-navy">
                    {t.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{t.name}</span>
                    <span className="block text-[13.5px] text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 lg:pb-32">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-2xl bg-navy px-8 py-16 sm:px-14 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:py-20" {...reveal("mask-up")}>
            <div className="max-w-[640px]" data-reveal-child>
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#9fd97f]">Free 30-minute business automation audit</p>
              <h2 className="mt-4 text-[32px] font-extrabold leading-[1.15] text-white sm:text-[42px]">Still running your business on Excel, paper &amp; WhatsApp?</h2>
              <p className="mt-5 text-[17px] leading-relaxed text-white/75">We&apos;ll map your workflow and show you exactly what to automate first. Free, no obligation.</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
              <Button href="/contact" variant="white">Book my free audit</Button>
              <Button href={company.whatsappHref} variant="ghost" external>WhatsApp us</Button>
            </div>
          </div>
        </div>
      </section>
      {/* Arms the scroll reveals once this page is hydrated */}
      <RevealController />
    </>
  );
}
