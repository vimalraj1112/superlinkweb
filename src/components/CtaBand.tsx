import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { reveal } from "@/components/motion/reveal";
import { WhatsAppIcon } from "@/components/Icon";
import { getContent } from "@/lib/content";

/**
 * Closing call-to-action before the footer, in the style of the Sosial
 * "Let's Build Together" section: a full-width white panel with a grid,
 * soft rings, a very large headline and two clear next steps.
 */
export default async function CtaBand({
  kicker = "Your next big idea starts here",
  title = (
    <>
      Let&rsquo;s Build <span className="text-navy">Together.</span>
    </>
  ),
  text = "Tell us where your business is today. We will show you what to automate, connect or secure first. Free, with no obligation.",
  cta = "Book a free demo",
}: {
  kicker?: string;
  title?: React.ReactNode;
  text?: string;
  cta?: string;
}) {
  const { company } = await getContent();
  return (
    <section aria-labelledby="final-cta-heading" className="relative overflow-hidden border-t border-line bg-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-dark" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-navy/15 sm:size-[48rem]" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 size-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-green/25 sm:size-[34rem]" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-10 h-56 w-[28rem] -translate-x-1/2 rounded-full bg-green/10 blur-[90px] sm:w-[42rem]" />

      <div className="container-x relative py-24 text-center sm:py-28 lg:py-36">
        <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-navy" {...reveal("fade")}>
          {kicker}
        </p>

        <h2
          id="final-cta-heading"
          className="mx-auto mt-6 max-w-5xl text-[clamp(2.6rem,7vw,6.4rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-ink"
          {...reveal("rise")}
        >
          {title}
        </h2>

        <div aria-hidden className="mx-auto mt-9 h-px w-24 bg-ink/15" {...reveal("scale")} />

        <p className="mx-auto mt-8 max-w-xl text-[16.5px] leading-relaxed text-body sm:text-[17.5px]" {...reveal("up")}>
          {text}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row" {...reveal("up")}>
          <Link
            href="/contact"
            className="group inline-flex h-[3.75rem] items-center justify-center gap-2 rounded-full border-2 border-ink bg-navy px-7 text-[16px] font-semibold text-white shadow-hard-sm transition-[transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            {cta}
            <ArrowUpRight className="size-[1.05rem] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} aria-hidden />
          </Link>
          <a
            href={company.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-[3.75rem] items-center justify-center gap-2 rounded-full border-2 border-ink bg-white px-7 text-[15px] font-semibold text-ink shadow-hard-xs transition-[transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            <WhatsAppIcon className="size-4 text-[#25D366]" />
            Chat on WhatsApp
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} aria-hidden />
          </a>
        </div>

        <p className="mt-7 text-[12px] uppercase tracking-[0.13em] text-muted" {...reveal("fade")}>
          No pitch decks. No pressure. Just a useful conversation.
        </p>
      </div>
    </section>
  );
}
