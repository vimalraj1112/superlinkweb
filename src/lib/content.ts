import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { buildContent, type SiteContent } from "@/lib/content-schema";
import { getStore } from "@/lib/store";

export const CONTENT_TAG = "site-content";

/**
 * The website's content: defaults from src/content/site.ts with any edits made
 * in the admin panel. Cached (pages stay static and fast) until an admin save
 * calls updateTag(CONTENT_TAG).
 */
export async function getContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("max");
  let saved: Record<string, unknown> = {};
  try {
    saved = await getStore().getContent();
  } catch (error) {
    console.error("[content] using defaults, store not available:", error);
  }
  return buildContent(saved);
}
