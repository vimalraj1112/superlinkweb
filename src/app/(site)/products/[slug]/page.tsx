import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck, MonitorSmartphone } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { RevealController } from "@/components/motion/RevealController";
import { reveal } from "@/components/motion/reveal";
import { Button, SectionHeading } from "@/components/ui";
import { products as productSlugs } from "@/content/site";
import { getContent } from "@/lib/content";

export function generateStaticParams() {
  return productSlugs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { products } = await getContent();
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  return { title: product.name, description: `${product.name}: ${product.summary} ${product.description}` };
}

/**
 * The route shell stays shared across every product link (instant navigation);
 * the product itself is read from the URL inside the Suspense boundary.
 */
export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  return (
    <div aria-hidden className="border-b border-line bg-mist">
      <div className="container-x grid animate-pulse gap-12 pb-16 pt-8 lg:grid-cols-[1.1fr_1fr] lg:pb-20 lg:pt-10">
        <div>
          <div className="h-4 w-40 rounded bg-line" />
          <div className="mt-10 h-4 w-28 rounded bg-line" />
          <div className="mt-5 h-14 w-3/4 rounded-lg bg-line" />
          <div className="mt-6 h-5 w-full max-w-[560px] rounded bg-line" />
          <div className="mt-3 h-5 w-2/3 rounded bg-line" />
        </div>
        <div className="aspect-[4/3] rounded-2xl bg-line" />
      </div>
    </div>
  );
}

async function ProductContent({ params }: { params: PageProps<"/products/[slug]">["params"] }) {
  const { slug } = await params;
  const { company, productDetails, products } = await getContent();
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  const detail = productDetails[product.slug];
  const others = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Products", href: "/products" }, { label: product.name }]}
        label={product.category}
        title={product.name}
        text={`${product.summary} ${product.description}`}
        image={product.image}
        imageAlt={`${product.name} in use`}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Book a free demo</Button>
          <Button href={company.whatsappHref} variant="outline" external>Ask on WhatsApp</Button>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14.5px] text-ink">
          {detail && (
            <span className="flex items-center gap-2"><MonitorSmartphone className="size-[18px] text-navy" aria-hidden />{detail.platforms}</span>
          )}
          {product.stat && (
            <span className="flex items-center gap-2"><span className="font-heading text-lg font-extrabold text-navy">{product.stat.value}</span>{product.stat.label}</span>
          )}
        </div>
      </PageHero>

      {/* Who it's for */}
      {detail && (
        <section className="border-b border-line bg-white py-10">
          <div className="container-x flex flex-col gap-5 md:flex-row md:items-center">
            <p className="label shrink-0" {...reveal("fade")}>Made for</p>
            <ul className="flex flex-wrap gap-3">
              {detail.audience.map((a) => (
                <li key={a} className="rounded-full border border-line bg-mist px-4 py-2 text-[14.5px] font-medium text-ink shadow-sm" {...reveal("up")}>{a}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Features */}
      {detail && (
        <section className="py-20 lg:py-28">
          <div className="container-x">
            <SectionHeading label="Features" title={`Everything ${product.name} does for you`} text="Every module works together, so your team enters information once and sees it everywhere." />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {detail.features.map((f, i) => (
                <div key={f.title} className="group rounded-2xl border border-line bg-white p-8 shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(11,21,51,.35)]" {...reveal("scale")}>
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-lg bg-navy-50 text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white"><Icon name={product.icon} className="size-6" /></span>
                    <span className="font-heading text-[15px] font-bold text-line">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-6 text-[20px] font-bold">{f.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Highlights with photo */}
      <section className="bg-mist py-20 lg:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {product.image && (
            <div className="relative aspect-[4/3.2] overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(11,21,51,.4)]" {...reveal("mask-up")}>
              <Image src={product.image} alt="" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
            </div>
          )}
          <div>
            <SectionHeading label="At a glance" title="Why teams choose it" />
            <ul className="mt-9 space-y-4">
              {product.highlights.map((h) => (
                <li key={h} className="flex gap-3 rounded-xl border border-line bg-white p-5 text-[15.5px] font-medium text-ink shadow-[0_10px_26px_-14px_rgba(11,21,51,.18)]" {...reveal("right")}>
                  <CircleCheck className="mt-0.5 size-5 shrink-0 text-green" aria-hidden />{h}
                </li>
              ))}
            </ul>
            <div className="mt-10" {...reveal("up")}><Button href="/contact">See it with your data</Button></div>
          </div>
        </div>
      </section>

      {/* Other products */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading label="More from SuperLink" title="Other products" />
            <Link href="/products" className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-navy" {...reveal("fade")}>
              All products <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {others.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="group flex flex-col rounded-2xl border border-line bg-white p-7 shadow-[0_12px_32px_-14px_rgba(11,21,51,.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(11,21,51,.35)]" {...reveal("up")}>
                <span className="grid size-11 place-items-center rounded-lg bg-navy-50 text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-white"><Icon name={p.icon} className="size-[22px]" /></span>
                <p className="mt-6 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-muted">{p.category}</p>
                <h3 className="mt-1.5 text-[21px] font-bold">{p.name}</h3>
                <p className="mt-2.5 flex-1 text-[15px] leading-relaxed">{p.summary}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-navy">Learn more <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`See ${product.name} in action.`} text="Book a free demo and we will walk you through it with your own workflow in mind." />
      <RevealController />
    </>
  );
}
