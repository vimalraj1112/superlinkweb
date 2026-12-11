import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CircleCheck, Quote } from "lucide-react";
import BookingCalendar from "@/components/BookingCalendar";
import CtaBand from "@/components/CtaBand";
import Hero from "@/components/home/Hero";
import { WhatsAppChat } from "@/components/home/WhatsAppChat";
import { Icon } from "@/components/Icon";
import { CountUp } from "@/components/motion/CountUp";
import { RevealController } from "@/components/motion/RevealController";
import { reveal } from "@/components/motion/reveal";
import { Button, CardPhoto, PhotoBadge, SectionHeading, TextLink } from "@/components/ui";
import { connectivity, industries, photos, process } from "@/content/site";
import { getContent } from "@/lib/content";

/** The first three steps after someone says hello. */
const firstSteps = [
  { number: "01", title: "Tell us what you need", body: "Share a little about your business and what is slowing your team down." },
  { number: "02", title: "Free 30-minute consultation", body: "We look at how you work today and suggest what to improve or automate first." },
  { number: "03", title: "Demo and proposal", body: "See the software in action, then get a clear quote and timeline." },
] as const;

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
              {[...products.map((p) => p.name), ...services.map((sv) => sv.short), "WhatsApp Integration", ...connectivity.slice(0, 3).map((c) => c.name)].map((item) => (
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
            <SectionHeading label="Our products" title="Ready-to-use software for your industry" text="Eight products designed and built by our own team. Quick to set up, and adapted to the way your business works." />
            <div {...reveal("fade")}><TextLink href="/products">View all products</TextLink></div>
          </div>

          {/* featured */}
          <Link href={`/products/${featured.slug}`} className="card card-lift group mt-14 grid overflow-hidden lg:grid-cols-2" {...reveal("scale")}>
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
              <Link key={p.slug} href={`/products/${p.slug}`} className="card card-lift group flex flex-col overflow-hidden" {...reveal("up")}>
                {p.image && <CardPhoto src={p.image}><PhotoBadge><Icon name={p.icon} className="size-[22px]" /></PhotoBadge></CardPhoto>}
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-[12.5px] font-semibold uppercase tracking-[0.1em] text-muted">{p.category}</p>
                  <h3 className="mt-1.5 text-[21px] font-bold">{p.name}</h3>
                  <p className="mt-2.5 flex-1 text-[15px] leading-relaxed">{p.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-navy">
                    Learn more <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-mist py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading center label="Our services" title="All your technology needs, from one team" text="We build, run, secure and market the technology your business depends on, from custom software and WhatsApp integration to cloud and cybersecurity." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Link key={s.id} href={`/services#${s.id}`} className="card card-lift group flex flex-col overflow-hidden" {...reveal("scale")}>
                <CardPhoto src={s.image}><PhotoBadge><Icon name={s.icon} className="size-[22px]" /></PhotoBadge></CardPhoto>
                <div className="flex flex-1 flex-col p-7">
                  <span className="font-heading text-[13px] font-bold text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1.5 text-[20px] font-bold leading-snug">{s.name}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed">{s.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-navy">
                    Learn more <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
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
              <Image src={photos.fieldEngineer} alt="SuperLink field engineer testing network equipment on site" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
            </div>
            <div {...reveal("up", 0.5)} className="absolute -bottom-6 -right-2 card-sm px-6 py-5 sm:-right-6">
              <p className="font-heading text-[30px] font-extrabold leading-none text-navy">2,000+</p>
              <p className="mt-1.5 text-[13.5px]">Links delivered across India</p>
            </div>
          </div>
          <div>
            <SectionHeading label="Connectivity" title="Business internet and networks you can rely on" text="Leased lines, fiber and SD-WAN for all your branches. Installed and maintained by our own field engineers across India, and monitored 24x7." />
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
            <SectionHeading label="Industries" title="Solutions for your industry" text="Each industry works differently. Our products are built around the daily work of each one." />
            <div {...reveal("fade")}><TextLink href="/industries">All industries</TextLink></div>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {industries.filter((i) => i.image).map((ind) => (
              <Link key={ind.name} href="/industries" className="card card-lift group overflow-hidden" {...reveal("up")}>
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
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading center label="How we work" title="From first call to go-live, step by step" />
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

      {/* HOW IT STARTS: a sample first chat on WhatsApp */}
      <section className="bg-mist py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading label="How it starts" title="It starts with a simple message" text="You don't need a detailed brief. Message us on WhatsApp, tell us what you need, and we will guide you from there." />

          <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="card min-w-0 overflow-hidden lg:col-span-7" {...reveal("left")}>
              <WhatsAppChat />
            </div>

            <div className="min-w-0 lg:col-span-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-muted" {...reveal("fade")}>What happens next</p>
              <ol className="mt-4 flex flex-col gap-4">
                {firstSteps.map((step) => (
                  <li key={step.number} className="card-sm card-lift flex items-start gap-4 px-5 py-4" {...reveal("right")}>
                    <span className="font-heading text-[30px] font-extrabold leading-none tracking-[-0.04em] text-navy">{step.number}</span>
                    <span className="pt-0.5">
                      <span className="block font-heading text-[17px] font-bold text-ink">{step.title}</span>
                      <span className="mt-1 block text-[14.5px] leading-relaxed">{step.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3" {...reveal("up")}>
                <a href={company.whatsappHref} target="_blank" rel="noopener" className="group inline-flex items-center gap-2 text-[15px] font-semibold text-navy">
                  Start with a message
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </a>
                <a href={company.phoneHref} className="text-[15px] font-medium text-muted underline underline-offset-4 transition-colors hover:text-navy">
                  Or call {company.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-t border-line py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading label="Client voices" title="What our clients say" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="card flex flex-col p-8" {...reveal("up")}>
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

      {/* BOOK A DEMO: pick a day and a time (Sosial booking calendar) */}
      <section id="book" className="relative overflow-hidden border-t border-line bg-white py-24 lg:py-32">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-dark" />
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green/10 blur-[110px] sm:size-[42rem]" />
        <div className="container-x relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className="flex items-center justify-center gap-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-navy" data-rail="Get in touch" {...reveal("fade")}>
              <span className="h-px w-8 bg-green" aria-hidden />
              Get in touch
            </p>
            <h2 className="mt-6 text-[clamp(2.4rem,5.4vw,4.4rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink" {...reveal("rise")}>
              Find a time to <span className="text-navy">talk.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[16.5px] leading-relaxed text-body sm:text-[17.5px]" {...reveal("up")}>
              Book a free 30-minute demo call. No pressure, just an honest conversation about how your business works today and how we can help.
            </p>
          </div>
          <div className="mt-12" {...reveal("scale")}>
            <BookingCalendar email={company.email} />
          </div>
        </div>
      </section>

      {/* CLOSING CTA: "Let's Build Together" (Sosial style) */}
      <CtaBand
        kicker="Free 30-minute consultation"
        text="Still running your business on Excel, paper and WhatsApp groups? We will look at how you work and show you what to automate first. Free, with no obligation."
        cta="Book a free consultation"
      />
      {/* Arms the scroll reveals once this page is hydrated */}
      <RevealController />
    </>
  );
}
