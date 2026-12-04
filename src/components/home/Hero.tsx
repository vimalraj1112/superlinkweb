"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { ArrowDown, CircleCheck } from "lucide-react";
import { useCallback, useSyncExternalStore } from "react";
import { Icon } from "@/components/Icon";
import { ArrowField } from "@/components/motion/ArrowField";
import { RotatingWords } from "@/components/motion/RotatingWords";
import { Button } from "@/components/ui";
import { photos } from "@/content/site";
import { isIntroComplete, subscribeIntroComplete } from "@/lib/intro-state";

/** Who the software runs, typed out one after another in the headline. */
const audiences = ["Hospitals.", "Schools.", "ISPs.", "Retail Stores.", "Enterprises.", "Businesses."] as const;

/** Stagger delay for one hero element (seconds). */
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/**
 * Home hero. Its entrance (CSS in globals.css, `.hero-in` / `.hero-mask`) is
 * held until the splash lifts, then plays in a short cascade, like the Sosial
 * hero. The headline types out the sectors the software runs.
 */
export default function Hero() {
  const subscribe = useCallback((listener: () => void) => subscribeIntroComplete(listener), []);
  const ready = useSyncExternalStore(subscribe, isIntroComplete, () => false);

  return (
    <section className="hero relative overflow-hidden bg-white" data-ready={ready ? "" : undefined}>
      {/* Arrow field that follows the cursor (from the Sosial hero). It fades in as the splash lifts. */}
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 transition-opacity duration-[1200ms] ${ready ? "opacity-100" : "opacity-0"}`}>
        <ArrowField />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_34%,rgba(76,181,26,0.08),transparent_45%)]" />
        <div className="absolute inset-0 bg-linear-to-r from-white/80 via-white/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white to-transparent" />
      </div>

      <div className="container-x relative grid items-start gap-14 pb-20 pt-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24 lg:pt-8">
        <div>
          <p className="hero-in label" style={d(0.05)}>
            AI-powered software · Made in Bengaluru
          </p>

          <h1 className="hero-in mt-5 text-[40px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-[54px] lg:text-[52px] xl:text-[60px]" style={d(0.15)}>
            <span className="sr-only">Software that runs India&apos;s growing hospitals, schools, ISPs, retail stores and enterprises.</span>
            <span aria-hidden="true">Software that runs India&apos;s growing </span>
            <span aria-hidden="true" className="block">
              <RotatingWords phrases={audiences} className="text-navy" />
            </span>
          </h1>

          <p className="hero-in mt-6 max-w-[540px] text-lg leading-relaxed" style={d(0.4)}>
            We build AI-powered platforms, custom applications and secure IT infrastructure for hospitals, schools, ISPs
            and enterprises, and support them 24x7.
          </p>

          <div className="hero-in mt-9 flex flex-wrap gap-3" style={d(0.55)}>
            <Button href="/contact">Book a free demo</Button>
            <Button href="/products" variant="outline">Explore products</Button>
          </div>

          <ul className="hero-in mt-10 flex flex-wrap gap-x-7 gap-y-3 text-[14.5px] text-ink" style={d(0.7)}>
            {["7 ready-to-use platforms", "PAN-India field team", "24x7 support"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CircleCheck className="size-[18px] text-green" aria-hidden />
                {t}
              </li>
            ))}
          </ul>

          <div className="hero-in mt-12 hidden items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-muted lg:flex" style={d(0.9)}>
            <ArrowDown aria-hidden="true" className="size-3.5 animate-bounce" strokeWidth={1.8} />
            Scroll to explore
          </div>
        </div>

        <div className="relative">
          {/* Photo is uncovered from the bottom while it settles from a slight zoom */}
          <div className="hero-mask relative aspect-[5/4] overflow-hidden rounded-2xl lg:aspect-[4/4.3]">
            <Image src={photos.heroTeam} alt="SuperLink team working with a client" fill priority sizes="(min-width:1024px) 560px, 100vw" className="hero-zoom object-cover" />
          </div>

          <div
            className="hero-in absolute -bottom-6 left-4 right-4 flex items-center gap-4 rounded-xl border border-line bg-white p-5 shadow-[0_24px_48px_-20px_rgba(11,21,51,.35)] sm:left-auto sm:right-[-12px] sm:w-[330px]"
            style={d(0.95)}
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-navy text-white">
              <Icon name="HeartPulse" className="size-6" />
            </span>
            <div>
              <p className="font-heading text-[26px] font-extrabold leading-none text-ink">+40%</p>
              <p className="mt-1 text-[13.5px] leading-snug">Process efficiency for hospitals using MediSync AI</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
