"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { intro } from "@/content/site";
import { markIntroComplete, markIntroPlaying } from "@/lib/intro-state";

type Phase = "playing" | "exiting" | "done";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The splash runs once per full document load. A client-side route change does
 * not replay it, but an ordinary browser refresh always does.
 */
let hasStartedThisDocument = false;

function lockScroll(lock: boolean) {
  document.documentElement.style.overflow = lock ? "hidden" : "";
  const target = document.getElementById("site-content");
  if (target) (target as HTMLElement & { inert: boolean }).inert = lock;
  window.dispatchEvent(new CustomEvent("superlink:scroll-lock", { detail: { locked: lock } }));
}

/**
 * SuperLink splash intro, ported from the Sosial site's SplashIntro.
 *
 * - Mounts client-side only, so server-rendered HTML is never blocked.
 * - Step 1: the S mark. Step 2: the mark gives way to the full lockup.
 *   Step 3: the tagline. Then the whole field fades and lifts away.
 * - Skips on click, Escape, Enter or Space. Always exits on its own.
 * - `?intro=0` skips it (for testing). The footer can replay it.
 * - A browser refresh always starts over on the home page, at the top
 *   (like the Sosial site). Opening a shared link still shows that page.
 */
export default function Intro() {
  const reduced = useReducedMotion();
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("done");
  const [step, setStep] = useState(0);
  const skipRef = useRef<HTMLButtonElement | null>(null);
  const startedRef = useRef(false);
  const wasPlaying = useRef(false);

  // Reduced-motion visitors see the final composition at once, then it exits quickly.
  const shownStep = reduced ? 3 : step;

  // Fade out first, then unmount. Pointer events are off while it fades, so the
  // page underneath is usable at once.
  const finish = useCallback(() => setPhase((p) => (p === "playing" ? "exiting" : p)), []);

  useEffect(() => {
    if (phase !== "exiting") return;
    // The hero starts its entrance while the splash fades away.
    markIntroComplete();
    const id = window.setTimeout(() => setPhase("done"), reduced ? 400 : 600);
    return () => window.clearTimeout(id);
  }, [phase, reduced]);

  const start = useCallback(() => {
    markIntroPlaying();
    setStep(0);
    setPhase("playing");
  }, []);

  // Timeline lives in an effect so Strict Mode can safely clear and rebuild the timers.
  useEffect(() => {
    if (phase !== "playing") return;

    if (reduced) {
      const id = window.setTimeout(finish, 450);
      return () => window.clearTimeout(id);
    }

    const ids = [
      window.setTimeout(() => setStep(1), intro.timeline.symbol),
      window.setTimeout(() => setStep(2), intro.timeline.wordmark),
      window.setTimeout(() => setStep(3), intro.timeline.tagline),
      window.setTimeout(finish, intro.timeline.exit),
      // Hard safety net: never trap a visitor on the intro.
      window.setTimeout(finish, intro.fallbackExit),
    ];
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [phase, reduced, finish]);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    // A refresh starts over: back to the home page, at the top, instead of the
    // browser restoring the page and scroll position the visitor was on.
    try {
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      if (nav?.type === "reload") {
        window.history.scrollRestoration = "manual";
        if (window.location.pathname !== "/") router.replace("/", { scroll: false });
        window.scrollTo(0, 0);
      }
    } catch {
      // Older browsers: the page simply stays where it was.
    }

    if (!intro.enabled || hasStartedThisDocument) {
      markIntroComplete();
      return;
    }
    hasStartedThisDocument = true;

    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("intro") === "0") {
        window.history.replaceState(window.history.state, "", window.location.pathname);
        markIntroComplete();
        return;
      }
    } catch {
      // The intro still works if history is unavailable.
    }

    // The intro is a mount-only spectacle; starting it from the effect keeps
    // SSR markup empty and lets Strict Mode re-run safely.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    start();
  }, [start, router]);

  useEffect(() => {
    if (phase !== "playing") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
        event.preventDefault();
        finish();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, finish]);

  useEffect(() => {
    if (phase === "playing") {
      wasPlaying.current = true;
      lockScroll(true);
      return;
    }
    // Release the page as soon as the fade starts.
    if (wasPlaying.current) {
      wasPlaying.current = false;
      lockScroll(false);
      const main = document.getElementById("main-content");
      const active = document.activeElement;
      if (main && (!active || active === document.body || active.closest("[data-splash]"))) {
        main.focus({ preventScroll: true });
      }
    }
  }, [phase]);

  useEffect(() => () => lockScroll(false), []);

  useEffect(() => {
    const replay = () => {
      window.scrollTo(0, 0);
      start();
    };
    window.addEventListener("superlink:replay-intro", replay);
    return () => window.removeEventListener("superlink:replay-intro", replay);
  }, [start]);

  useEffect(() => {
    if (phase === "playing" && !reduced) {
      const id = window.setTimeout(() => skipRef.current?.focus({ preventScroll: true }), 80);
      return () => window.clearTimeout(id);
    }
  }, [phase, reduced]);

  if (phase === "done") return null;
  const exiting = phase === "exiting";

  return (
    <motion.div
      key="splash"
      data-splash="true"
      role="dialog"
      aria-modal="true"
      aria-label="SuperLink IT Services Private Limited introduction"
      className={`grain fixed inset-0 z-[90] flex flex-col overflow-hidden bg-white text-ink ${exiting ? "pointer-events-none" : ""}`}
      initial={{ opacity: 1, scale: 1 }}
      animate={exiting ? (reduced ? { opacity: 0 } : { opacity: 0, scale: 1.015 }) : { opacity: 1, scale: 1 }}
      transition={{ duration: reduced ? 0.35 : 0.55, ease: EASE }}
      onClick={() => finish()}
    >
      {/* Ambient field: soft brand glows on plain white (no lines) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -left-[12%] top-[50%] h-[44rem] w-[44rem] rounded-full bg-[#4cb51a] blur-[140px]"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.1 }}
          transition={{ duration: 2.4, ease: EASE }}
        />
        <motion.div
          className="absolute -right-[15%] -top-[18%] h-[42rem] w-[42rem] rounded-full bg-[#0b3a9e] blur-[150px]"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.1 }}
          transition={{ duration: 2.6, ease: EASE }}
        />
      </div>

      {/* Top row */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-6 sm:px-8 sm:pt-8">
        <motion.p
          className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-ink/50"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {intro.kicker}
        </motion.p>
        <motion.p
          className="hidden text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ink/40 sm:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          {intro.location}
        </motion.p>
      </div>

      {/* Centre */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 text-center">
        {/* Step 1: the big company logo */}
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.86, y: 10 }}
          animate={shownStep >= 1 ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.86, y: 10 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <Image
            src="/logo-badge.png"
            alt="SuperLink IT Services logo"
            width={512}
            height={512}
            priority
            sizes="(min-width: 640px) 340px, 240px"
            className="h-auto w-[15rem] drop-shadow-[0_24px_40px_rgba(11,58,158,0.14)] sm:w-[19rem] md:w-[21rem] [@media(max-height:700px)]:w-[13rem]"
          />
        </motion.div>

        {/* Step 2: the full company name rises in */}
        <motion.h2
          className="mt-4 font-heading text-[1.9rem] font-extrabold leading-[1.1] tracking-[-0.02em] sm:mt-6 sm:text-[2.6rem] md:text-[3.1rem]"
          initial={reduced ? false : { opacity: 0, y: 22 }}
          animate={shownStep >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <span className="text-navy">{intro.name}</span>{" "}
          <span className="block text-ink sm:inline">{intro.legalLine}</span>
        </motion.h2>

        {/* Step 3: a brand line draws under the name */}
        <motion.span
          aria-hidden="true"
          className="mt-5 block h-[3px] w-28 origin-center rounded-full bg-linear-to-r from-navy to-green sm:mt-7 sm:w-36"
          initial={reduced ? false : { scaleX: 0, opacity: 0 }}
          animate={shownStep >= 3 ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        />
      </div>

      {/* Bottom row */}
      <div className="relative z-10 flex items-center justify-between px-5 pb-6 sm:px-8 sm:pb-8">
        <motion.p
          className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-ink/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: shownStep >= 3 ? 1 : 0 }}
          transition={{ duration: 0.6 }}
        >
          {intro.footerLine}
        </motion.p>
        <motion.button
          ref={skipRef}
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            finish();
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-2 border-ink/25 px-4 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-ink/70 transition-colors hover:border-navy hover:text-navy"
        >
          Skip intro
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            &rarr;
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}

/** Footer control that replays the intro without a full reload. */
export function ReplayIntroButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={`text-left transition-colors hover:text-navy ${className}`}
      onClick={() => window.dispatchEvent(new Event("superlink:replay-intro"))}
    >
      Replay intro
    </button>
  );
}
