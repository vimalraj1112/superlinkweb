"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { useCallback, useSyncExternalStore } from "react";
import { isIntroComplete, subscribeIntroComplete } from "@/lib/intro-state";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

type Crumb = { label: string; href?: string };

/**
 * Top of every inner page. Uses the same entrance as the home hero (held
 * until the splash lifts), with breadcrumbs and an optional photo.
 */
export default function PageHero({
  label,
  title,
  text,
  crumbs,
  image,
  imageAlt = "",
  children,
}: {
  label: string;
  title: ReactNode;
  text?: string;
  crumbs: Crumb[];
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  const subscribe = useCallback((listener: () => void) => subscribeIntroComplete(listener), []);
  const ready = useSyncExternalStore(subscribe, isIntroComplete, () => false);

  return (
    <section className="hero relative overflow-hidden border-b border-line bg-mist" data-ready={ready ? "" : undefined}>
      <div aria-hidden className="bg-grid-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className={`container-x relative grid gap-12 pb-16 pt-8 lg:pb-20 lg:pt-10 ${image ? "items-center lg:grid-cols-[1.1fr_1fr] lg:gap-16" : ""}`}>
        <div className={image ? "" : "max-w-[820px]"}>
          <nav aria-label="Breadcrumb" className="hero-in" style={d(0)}>
            <ol className="flex flex-wrap items-center gap-1.5 text-[13.5px] text-muted">
              <li><Link href="/" className="hover:text-navy">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3.5" aria-hidden />
                  {c.href ? <Link href={c.href} className="hover:text-navy">{c.label}</Link> : <span className="font-medium text-ink" aria-current="page">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <p className="hero-in label mt-8 flex items-center gap-3" style={d(0.08)}>
            <span className="h-px w-8 bg-green" aria-hidden />
            {label}
          </p>
          <h1 className="hero-in mt-4 text-[38px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-[50px] lg:text-[56px]" style={d(0.16)}>
            {title}
          </h1>
          {text && (
            <p className="hero-in mt-6 max-w-[620px] text-lg leading-relaxed" style={d(0.3)}>
              {text}
            </p>
          )}
          {children && (
            <div className="hero-in mt-9" style={d(0.42)}>
              {children}
            </div>
          )}
        </div>

        {image && (
          <div className="hero-mask relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(11,21,51,.4)]">
            <Image src={image} alt={imageAlt} fill priority sizes="(min-width:1024px) 540px, 100vw" className="hero-zoom object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
