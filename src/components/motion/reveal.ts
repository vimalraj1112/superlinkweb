/**
 * Scroll-reveal variants (same system as the Sosial site). Motion is driven by
 * RevealController + globals.css, so this works in server components and never
 * hides content when JavaScript is unavailable.
 *
 * Spread onto any element: `<h2 {...reveal("rise")}>`.
 */
export type RevealVariant =
  | "up"
  | "left"
  | "right"
  | "scale"
  | "fade"
  | "blur"
  | "rise"
  | "draw"
  | "mask-up"
  | "mask-left"
  | "mask-right";

export function reveal(variant: RevealVariant = "up", delay?: number, repeat = false): Record<string, string> {
  return {
    "data-reveal": variant,
    ...(delay ? { "data-reveal-delay": String(delay) } : {}),
    ...(repeat ? { "data-reveal-repeat": "" } : {}),
  };
}
