import "server-only";
import { fileStore } from "./file";
import { createPostgresStore } from "./postgres";
import type { Store } from "./types";

export type { Enquiry, EnquiryStatus, NewEnquiry, Store } from "./types";

let pg: Store | undefined;

/**
 * Picks the store: Postgres when DATABASE_URL is set, otherwise the local JSON
 * file. On a host without a database (e.g. Vercel) there is no writable disk, so
 * this throws rather than pretending to save, and callers fall back safely.
 */
export function getStore(): Store {
  const url = process.env.DATABASE_URL;
  if (url) return (pg ??= createPostgresStore(url));
  if (process.env.VERCEL) throw new Error("No database configured: set DATABASE_URL.");
  return fileStore;
}
