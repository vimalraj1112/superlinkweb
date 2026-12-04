import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { reveal } from "@/components/motion/reveal";

type BtnProps = { href: string; children: React.ReactNode; variant?: "primary" | "outline" | "white" | "ghost"; className?: string; external?: boolean };

export function Button({ href, children, variant = "primary", className = "", external }: BtnProps) {
  const base =
    "group inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 text-[15px] font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy";
  const styles = {
    primary: "bg-navy text-white shadow-[0_8px_20px_-8px_rgba(11,58,158,.55)] hover:bg-navy-700",
    outline: "border border-line bg-white text-ink hover:border-navy hover:text-navy",
    white: "bg-white text-navy hover:bg-navy-50",
    ghost: "border border-white/30 text-white hover:bg-white/10",
  }[variant];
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

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-navy">
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
    </Link>
  );
}

export function SectionHeading({ label, title, text, center = false }: { label: string; title: React.ReactNode; text?: string; center?: boolean }) {
  return (
    <div className={`max-w-[680px] ${center ? "mx-auto text-center" : ""}`}>
      <p className={`label flex items-center gap-3 ${center ? "justify-center" : ""}`} {...reveal("fade")}>
        <span className="h-px w-8 origin-left bg-green" {...reveal("draw")} aria-hidden />
        {label}
      </p>
      <h2 className="mt-4 text-[34px] font-bold leading-[1.15] sm:text-[44px]" {...reveal("rise")}>{title}</h2>
      {text && <p className="mt-5 text-[17px] leading-relaxed sm:text-lg" {...reveal("up")}>{text}</p>}
    </div>
  );
}
