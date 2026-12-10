import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { reveal } from "@/components/motion/reveal";

type BtnProps = { href: string; children: React.ReactNode; variant?: "primary" | "outline" | "white" | "ghost"; className?: string; external?: boolean };

/**
 * Buttons use the Sosial press effect: an ink border with a hard offset shadow
 * that grows as the button lifts towards the pointer and disappears on click.
 */
export const buttonBase =
  "group inline-flex h-12 select-none items-center justify-center gap-2 rounded-lg border-2 px-6 text-[15px] font-semibold transition-[transform,box-shadow,background-color,color] duration-200 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:pointer-events-none disabled:opacity-60";

export const buttonStyles = {
  primary: "border-ink bg-navy text-white shadow-hard-sm hover:bg-navy-700 hover:shadow-hard",
  outline: "border-ink bg-white text-ink shadow-hard-xs hover:shadow-hard-sm",
  /* On navy panels: green shadow on the white button, white shadow on the ghost one. */
  white: "border-ink bg-white text-navy shadow-[3px_3px_0_0_var(--color-green)] hover:shadow-[5px_5px_0_0_var(--color-green)]",
  ghost: "border-white text-white shadow-[3px_3px_0_0_rgba(255,255,255,.85)] hover:bg-white/10 hover:shadow-[5px_5px_0_0_rgba(255,255,255,.85)]",
} as const;

export function Button({ href, children, variant = "primary", className = "", external }: BtnProps) {
  const base = buttonBase;
  const styles = buttonStyles[variant];
  const content = (
    <>
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener" className={`${base} ${styles} ${className}`}>{content}</a>
  ) : (
    <Link href={href} className={`${base} ${styles} ${className}`}>{content}</Link>
  );
}

/**
 * Topic photo at the top of a card, shown clean (no overlay). Use it as the first
 * child of an `overflow-hidden` card; it zooms slightly when the card (a `group`)
 * is hovered. `children` sit on the photo, e.g. the topic icon badge.
 */
export function CardPhoto({ src, sizes = "(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw", children }: { src: string; sizes?: string; children?: React.ReactNode }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden">
      <Image src={src} alt="" fill sizes={sizes} className="object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
      {children}
    </div>
  );
}

/** White icon badge for the corner of a CardPhoto. */
export function PhotoBadge({ children }: { children: React.ReactNode }) {
  return <span className="absolute left-4 top-4 grid size-11 place-items-center rounded-xl border-2 border-ink bg-white text-navy shadow-hard-xs">{children}</span>;
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-navy">
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
    </Link>
  );
}

/** `rail` names the section in the pinned title rail on the right (defaults to the label; false leaves it out). */
export function SectionHeading({ label, title, text, center = false, rail }: { label: string; title: React.ReactNode; text?: string; center?: boolean; rail?: string | false }) {
  return (
    <div className={`max-w-[680px] ${center ? "mx-auto text-center" : ""}`}>
      <p className={`label flex items-center gap-3 ${center ? "justify-center" : ""}`} data-rail={rail === false ? undefined : rail ?? label} {...reveal("fade")}>
        <span className="h-px w-8 origin-left bg-green" {...reveal("draw")} aria-hidden />
        {label}
      </p>
      <h2 className="mt-4 text-[34px] font-bold leading-[1.15] sm:text-[44px]" {...reveal("rise")}>{title}</h2>
      {text && <p className="mt-5 text-[17px] leading-relaxed sm:text-lg" {...reveal("up")}>{text}</p>}
    </div>
  );
}
