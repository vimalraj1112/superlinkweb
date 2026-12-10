import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { WhatsAppIcon } from "@/components/Icon";
import Intro from "@/components/Intro";
import { SectionRail } from "@/components/motion/SectionRail";
import { SiteCursor } from "@/components/motion/SiteCursor";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { getContent } from "@/lib/content";

/**
 * The public website: intro splash, smooth scroll, header, footer, WhatsApp
 * button, the custom cursor and the pinned section-title rail (from Sosial).
 */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { company } = await getContent();
  return (
    <>
      <a href="#main-content" className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-navy px-4 py-3 text-sm font-semibold text-white transition-transform focus:translate-y-0">
        Skip to content
      </a>
      <Intro />
      <SmoothScroll />
      <div id="site-content" className="flex min-h-screen flex-col">
        <Header contact={{ phone: company.phone, phoneHref: company.phoneHref, email: company.email, whatsappHref: company.whatsappHref }} />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <Footer />
        <a
          href={company.whatsappHref}
          target="_blank"
          rel="noopener"
          aria-label="Chat with us on WhatsApp"
          className="fixed bottom-6 right-6 z-40 grid size-14 place-items-center rounded-full border-2 border-ink bg-[#25D366] text-white shadow-hard-sm transition-[transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
        >
          <WhatsAppIcon className="size-7" />
        </a>
      </div>
      <SiteCursor />
      <SectionRail />
    </>
  );
}
