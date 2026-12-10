"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { nav, products } from "@/content/site";
import { cn } from "@/lib/utils";
import { Icon, WhatsAppIcon } from "./Icon";

export function Logo({ className = "", compact = false, light = false }: { className?: string; compact?: boolean; light?: boolean }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5 transition-opacity hover:opacity-80", className)} aria-label="SuperLink IT Services Pvt. Ltd. home">
      <Image src="/logo-mark.png" alt="" width={40} height={39} priority className={compact ? "h-8 w-auto" : undefined} />
      <span className="leading-none">
        <span className={cn("block font-heading font-extrabold tracking-[-0.02em]", compact ? "text-[18px]" : "text-[21px]", light ? "text-white" : "text-navy")}>SuperLink</span>
        <span className={cn("block whitespace-nowrap font-semibold tracking-[0.16em] text-green", compact ? "mt-0.5 text-[8.5px]" : "mt-1 text-[10px]")}>IT SERVICES PVT. LTD.</span>
      </span>
    </Link>
  );
}

export type HeaderContact = { phone: string; phoneHref: string; email: string; whatsappHref: string };

type IsActive = (href: string) => boolean;
const noneActive: IsActive = () => false;

/** Nav link with the Sosial underline that draws in from the left on hover. */
const navLinkClass =
  "relative inline-flex items-center gap-1.5 px-3 py-2 text-[0.875rem] font-medium transition-colors after:pointer-events-none after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-[var(--ease-brand)] after:content-[''] hover:text-navy hover:after:scale-x-100 focus-visible:after:scale-x-100";

/**
 * The current URL is only known at request time on dynamic routes, so the parts
 * that highlight the active link sit in their own Suspense boundary. The
 * fallback is the same nav without the highlight.
 */
function useIsActive(): IsActive {
  const pathname = usePathname();
  return (href) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));
}

function ActiveDesktopNav() {
  return <DesktopNav isActive={useIsActive()} />;
}

function ActiveMobileNav(props: { contact: HeaderContact; close: () => void }) {
  return <MobileNav {...props} isActive={useIsActive()} />;
}

/** Contact details come from the server (editable in the admin panel). */
export default function Header({ contact }: { contact: HeaderContact }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  // Lock the page (and pause the smooth scroll) while the mobile menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    window.dispatchEvent(new CustomEvent("superlink:scroll-lock", { detail: { locked: open } }));
    return () => {
      document.documentElement.style.overflow = "";
      window.dispatchEvent(new CustomEvent("superlink:scroll-lock", { detail: { locked: false } }));
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const roundIcon = "hidden size-9 place-items-center rounded-full border-2 border-ink/20 text-ink transition-colors hover:border-navy hover:text-navy xl:grid";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-ink/10 bg-white/92 text-ink backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1360px] items-center justify-between gap-5 px-5 sm:px-8 lg:h-[4.25rem]">
          <Logo compact className="shrink-0" />

          <Suspense fallback={<DesktopNav isActive={noneActive} />}>
            <ActiveDesktopNav />
          </Suspense>

          <div className="flex items-center gap-2 lg:ml-3">
            <a href={contact.phoneHref} aria-label="Call SuperLink" className={roundIcon}>
              <Phone className="size-4" strokeWidth={1.8} aria-hidden />
            </a>
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Message SuperLink on WhatsApp" className={roundIcon}>
              <WhatsAppIcon className="size-[1.05rem]" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className="grid size-9 place-items-center rounded-full border-2 border-ink/20 text-ink transition-colors hover:border-ink lg:hidden"
            >
              <Menu className="size-5" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduced ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-white text-ink lg:hidden"
          >
            <div className="flex h-16 shrink-0 items-center justify-between px-5 sm:px-8">
              <Logo compact />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                autoFocus
                className="grid size-10 place-items-center rounded-full border-2 border-ink/20 text-ink"
              >
                <X className="size-5" strokeWidth={1.6} />
              </button>
            </div>
            <Suspense fallback={<MobileNav contact={contact} close={() => setOpen(false)} isActive={noneActive} />}>
              <ActiveMobileNav contact={contact} close={() => setOpen(false)} />
            </Suspense>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function DesktopNav({ isActive }: { isActive: IsActive }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const reduced = useReducedMotion();

  const show = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setMenuOpen(true);
  };
  const hideSoon = () => {
    closeTimer.current = window.setTimeout(() => setMenuOpen(false), 160);
  };

  return (
    <nav className="ml-auto hidden items-center gap-0.5 lg:flex" aria-label="Main">
      {nav.map((item) => {
        const active = isActive(item.href);
        const tone = active ? "text-navy after:scale-x-100" : "text-ink";
        if (item.href !== "/products") {
          return (
            <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={cn(navLinkClass, tone)}>
              {item.label}
            </Link>
          );
        }
        return (
          <div
            key={item.href}
            className="relative"
            onMouseEnter={show}
            onMouseLeave={hideSoon}
            onFocus={show}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setMenuOpen(false);
            }}
          >
            <Link href={item.href} aria-current={active ? "page" : undefined} aria-expanded={menuOpen} className={cn(navLinkClass, menuOpen ? "text-navy after:scale-x-100" : tone)}>
              {item.label}
              <ChevronDown aria-hidden className={cn("size-3.5 transition-transform duration-300", menuOpen && "rotate-180")} strokeWidth={1.8} />
            </Link>
            <AnimatePresence>
              {menuOpen ? (
                <motion.div
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-1/2 top-[calc(100%+0.6rem)] w-[40rem] -translate-x-1/2 rounded-2xl border-2 border-ink bg-white p-3 text-ink shadow-hard-lg"
                >
                  <div className="grid grid-cols-2 gap-1">
                    {products.map((p) => (
                      <Link key={p.slug} href={`/products/${p.slug}`} onClick={() => setMenuOpen(false)} className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-mist">
                        <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-ink/15 bg-navy-50 text-navy transition-colors group-hover:bg-navy group-hover:text-white">
                          <Icon name={p.icon} className="size-[18px]" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-heading text-[0.95rem] font-semibold">{p.name}</span>
                          <span className="mt-0.5 block text-[0.75rem] leading-snug text-muted">{p.category}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-line px-3 pt-3">
                    <p className="text-[0.7rem] uppercase tracking-[0.12em] text-muted">Ready-to-use platforms</p>
                    <Link href="/products" onClick={() => setMenuOpen(false)} className="group inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-navy">
                      View all products
                      <ArrowUpRight aria-hidden className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.8} />
                    </Link>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </nav>
  );
}

function MobileNav({ contact, close, isActive }: { contact: HeaderContact; close: () => void; isActive: IsActive }) {
  return (
    <div className="flex flex-1 flex-col justify-between px-5 pb-10 pt-6 sm:px-8">
      <nav aria-label="Mobile" className="flex flex-col">
        {nav.map((item, index) => (
          <div key={item.href} className="border-b border-line">
            <Link
              href={item.href}
              onClick={close}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "flex items-baseline justify-between py-4 font-heading text-3xl font-semibold tracking-[-0.03em] transition-colors",
                isActive(item.href) ? "text-navy" : "text-ink hover:text-navy",
              )}
            >
              {item.label}
              <span className="font-mono text-[0.65rem] tracking-widest text-muted">0{index + 1}</span>
            </Link>
            {item.href === "/products" && (
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 pb-5">
                {products.map((p) => (
                  <Link key={p.slug} href={`/products/${p.slug}`} onClick={close} className="text-[0.82rem] leading-snug text-body transition-colors hover:text-navy">
                    {p.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      <div className="mt-10 flex flex-col gap-4">
        <Link
          href="/contact"
          onClick={close}
          className="flex h-14 items-center justify-between rounded-full border-2 border-ink bg-navy px-6 text-[0.9rem] font-semibold text-white shadow-hard-sm transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-hard"
        >
          Book a free demo
          <ArrowUpRight aria-hidden className="size-4" strokeWidth={2} />
        </Link>
        <div className="grid grid-cols-2 gap-3">
          <a href={contact.phoneHref} className="flex h-12 items-center justify-center gap-2 rounded-full border-2 border-ink/20 text-[0.85rem] font-medium text-ink">
            <Phone aria-hidden className="size-4" strokeWidth={1.8} /> Call
          </a>
          <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-full border-2 border-ink/20 text-[0.85rem] font-medium text-ink">
            <WhatsAppIcon className="size-4" /> WhatsApp
          </a>
        </div>
        <p className="text-[0.78rem] leading-relaxed text-muted">
          Prefer to write?{" "}
          <a className="font-semibold text-navy underline underline-offset-4" href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </div>
    </div>
  );
}
