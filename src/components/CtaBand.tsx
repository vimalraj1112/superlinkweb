import { Button } from "@/components/ui";
import { reveal } from "@/components/motion/reveal";
import { getContent } from "@/lib/content";

/** Closing call-to-action, shared by the inner pages. */
export default async function CtaBand({
  kicker = "Free 30-minute consultation",
  title = "Let's build what your business needs next.",
  text = "Tell us where you are today. We will show you what to automate, connect or secure first. Free, no obligation.",
}: {
  kicker?: string;
  title?: string;
  text?: string;
}) {
  const { company } = await getContent();
  return (
    <section className="py-24 lg:py-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-2xl bg-navy px-8 py-16 shadow-[0_30px_60px_-30px_rgba(11,58,158,.6)] sm:px-14 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:py-20" {...reveal("mask-up")}>
          <div aria-hidden className="absolute -right-24 -top-24 size-80 rounded-full bg-green/20 blur-3xl" />
          <div className="relative max-w-[640px]" data-reveal-child>
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#9fd97f]">{kicker}</p>
            <h2 className="mt-4 text-[32px] font-extrabold leading-[1.15] text-white sm:text-[42px]">{title}</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-white/75">{text}</p>
          </div>
          <div className="relative mt-10 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <Button href="/contact" variant="white">Book a free demo</Button>
            <Button href={company.whatsappHref} variant="ghost" external>WhatsApp us</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
