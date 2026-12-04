import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { ContentOverrides, Enquiry, Store } from "./types";

type Data = { enquiries: Enquiry[]; content: ContentOverrides };

const DIR = path.join(process.cwd(), "data");
const FILE = path.join(DIR, "store.json");

async function load(): Promise<Data> {
  try {
    const parsed = JSON.parse(await readFile(FILE, "utf8")) as Partial<Data>;
    return { enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [], content: parsed.content ?? {} };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return { enquiries: [], content: {} };
    throw error;
  }
}

/** Writes go one at a time, to a temp file first, so the store is never half-written. */
let queue: Promise<unknown> = Promise.resolve();
function update<T>(change: (data: Data) => T): Promise<T> {
  const run = queue.then(async () => {
    const data = await load();
    const result = change(data);
    await mkdir(DIR, { recursive: true });
    const tmp = `${FILE}.${process.pid}.tmp`;
    await writeFile(tmp, JSON.stringify(data, null, 2), "utf8");
    await rename(tmp, FILE);
    return result;
  });
  queue = run.catch(() => undefined);
  return run;
}

/** Local JSON store in /data (git-ignored). For this computer only, not for hosting. */
export const fileStore: Store = {
  addEnquiry: (input) =>
    update((data) => {
      const enquiry: Enquiry = { ...input, id: randomUUID(), createdAt: new Date().toISOString(), status: "new" };
      data.enquiries.unshift(enquiry);
      return enquiry;
    }),
  listEnquiries: async () => (await load()).enquiries,
  setEnquiryStatus: (id, status) =>
    update((data) => {
      const e = data.enquiries.find((x) => x.id === id);
      if (e) e.status = status;
    }),
  deleteEnquiry: (id) =>
    update((data) => {
      data.enquiries = data.enquiries.filter((x) => x.id !== id);
    }),
  getContent: async () => (await load()).content,
  saveContentSection: (section, value) =>
    update((data) => {
      data.content[section] = value;
    }),
};
