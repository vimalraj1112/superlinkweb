"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { nav, products } from "@/content/site";
import { Icon } from "./Icon";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${className}`} aria-label="SuperLink IT Services Pvt. Ltd. home">
      <Image src="/logo-mark.png" alt="" width={40} height={39} priority />
      <span className="leading-none">
        <span className="block font-heading text-[21px] font-extrabold tracking-[-0.02em] text-navy">SuperLink</span>
        <span className="mt-1 block whitespace-nowrap text-[10px] font-semibold tracking-[0.16em] text-green">IT SERVICES PVT. LTD.</span>
      </span>
    </Link>
  );
}

export type HeaderContact = { phone: string; phoneHref: string; email: string };

type IsActive = (href: string) => boolean;
const noneActive: IsActive = () => false;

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
export default function Header({ contact: company }: { contact: HeaderContact }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      {/* utility bar */}
      <div className="hidden border-b border-line bg-mist text-[13px] text-muted md:block">
        <div className="mx-auto flex h-10 w-full max-w-[1440px] items-center justify-between px-4 sm:px-6">
          <p>Software · AI · Cloud · Cybersecurity · Connectivity, from Bengaluru to all of India</p>
          <div className="flex items-center gap-6">
            <a href={company.phoneHref} className="flex items-center gap-1.5 hover:text-navy"><Phone className="size-3.5" aria-hidden />{company.phone}</a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-1.5 hover:text-navy"><Mail className="size-3.5" aria-hidden />{company.email}</a>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow duration-300 ${scrolled ? "border-line shadow-[0_6px_24px_-12px_rgba(11,21,51,.18)]" : "border-transparent"}`}>
        <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between gap-6 px-4 sm:px-6">
          <Logo />

          <Suspense fallback={<DesktopNav isActive={noneActive} />}>
            <ActiveDesktopNav />
          </Suspense>

          <div className="flex items-center gap-3">
            <Link href="/contact" className="hidden h-11 items-center whitespace-nowrap rounded-lg bg-navy px-5 text-[15px] font-semibold text-white transition-colors hover:bg-navy-700 sm:inline-flex">
              Book a Demo
            </Link>
            <button onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-lg border border-line text-ink lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="fixed inset-x-0 bottom-0 top-[76px] overflow-y-auto bg-white lg:hidden">
            <Suspense fallback={<MobileNav contact={company} close={() => setOpen(false)} isActive={noneActive} />}>
              <ActiveMobileNav contact={company} close={() => setOpen(false)} />
            </Suspense>
          </div>
        )}
      </header>
    </>
  );
}

function DesktopNav({ isActive }: { isActive: IsActive }) {
  return (
    <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
      {nav.map((item) =>
        item.href === "/products" ? (
          <div key={item.href} className="group relative">
            <Link href={item.href} className={`flex h-10 items-center gap-1 rounded-md px-2.5 text-[14.5px] font-medium xl:px-3.5 xl:text-[15px] transition-colors hover:text-navy ${isActive(item.href) ? "text-navy" : "text-ink"}`}>
              {item.label}
              <ChevronDown className="size-4 transition-transform duration-300 group-hover:rotate-180" aria-hidden />
            </Link>
            <div className="invisible absolute left-1/2 top-full w-[560px] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="grid grid-cols-2 gap-1 rounded-xl border border-line bg-white p-3 shadow-[0_24px_48px_-16px_rgba(11,21,51,.22)]">
                {products.map((p) => (
                  <Link key={p.slug} href={`/products/${p.slug}`} className="flex gap-3 rounded-lg p-3 transition-colors hover:bg-mist">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-navy-50 text-navy"><Icon name={p.icon} className="size-[18px]" /></span>
                    <span>
                      <span className="block text-[14.5px] font-semibold text-ink">{p.name}</span>
                      <span className="block text-[13px] leading-snug text-muted">{p.category}</span>
                    </span>
                  </Link>
                ))}
                <Link href="/products" className="col-span-2 mt-1 rounded-lg bg-mist px-4 py-3 text-[14px] font-semibold text-navy hover:bg-navy-50">View all products →</Link>
              </div>
            </div>
          </div>
        ) : (
          <Link key={item.href} href={item.href} className={`relative flex h-10 items-center rounded-md px-2.5 text-[14.5px] font-medium xl:px-3.5 xl:text-[15px] transition-colors hover:text-navy ${isActive(item.href) ? "text-navy" : "text-ink"}`}>
            {item.label}
            {isActive(item.href) && <span className="absolute inset-x-2.5 -bottom-[18px] xl:inset-x-3.5 h-[2px] bg-navy" />}
          </Link>
        )
      )}
    </nav>
  );
}

function MobileNav({ contact, close, isActive }: { contact: HeaderContact; close: () => void; isActive: IsActive }) {
  return (
    <nav className="container-x flex flex-col py-6" aria-label="Mobile">
      {nav.map((item) => (
        <div key={item.href}>
          <Link href={item.href} onClick={close} className={`block border-b border-line py-4 font-heading text-xl font-semibold ${isActive(item.href) ? "text-navy" : "text-ink"}`}>{item.label}</Link>
          {item.href === "/products" && (
            <div className="grid grid-cols-2 gap-x-4 border-b border-line py-3">
              {products.map((p) => (
                <Link key={p.slug} href={`/products/${p.slug}`} onClick={close} className="py-2 text-[15px] text-body">{p.name}</Link>
              ))}
            </div>
          )}
        </div>
      ))}
      <Link href="/contact" onClick={close} className="mt-6 inline-flex h-12 items-center justify-center rounded-lg bg-navy font-semibold text-white">Book a Demo</Link>
      <a href={contact.phoneHref} className="mt-3 inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-line font-semibold text-ink"><Phone className="size-4" />{contact.phone}</a>
    </nav>
  );
}
