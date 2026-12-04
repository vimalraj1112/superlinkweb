import "server-only";
import { neon } from "@neondatabase/serverless";
import type { ContentOverrides, Enquiry, EnquiryStatus, Store } from "./types";

/**
 * Postgres store (Neon), used when DATABASE_URL is set.
 * NOT YET TESTED against a real database: verify before going live.
 */
export function createPostgresStore(url: string): Store {
  const sql = neon(url);
  let ready: Promise<unknown> | undefined;
  const init = () =>
    (ready ??= Promise.all([
      sql`create table if not exists enquiries (
        id uuid primary key default gen_random_uuid(),
        created_at timestamptz not null default now(),
        name text not null, company text not null default '', phone text not null,
        email text not null default '', topic text not null, message text not null default '',
        status text not null default 'new')`,
      sql`create table if not exists site_content (
        section text primary key, value jsonb not null, updated_at timestamptz not null default now())`,
    ]));

  const toEnquiry = (r: Record<string, unknown>): Enquiry => ({
    id: String(r.id),
    createdAt: new Date(r.created_at as string).toISOString(),
    name: String(r.name),
    company: String(r.company),
    phone: String(r.phone),
    email: String(r.email),
    topic: String(r.topic),
    message: String(r.message),
    status: r.status as EnquiryStatus,
  });

  return {
    async addEnquiry(e) {
      await init();
      const rows = await sql`insert into enquiries (name, company, phone, email, topic, message)
        values (${e.name}, ${e.company}, ${e.phone}, ${e.email}, ${e.topic}, ${e.message}) returning *`;
      return toEnquiry(rows[0]);
    },
    async listEnquiries() {
      await init();
      return (await sql`select * from enquiries order by created_at desc limit 1000`).map(toEnquiry);
    },
    async setEnquiryStatus(id, status) {
      await init();
      await sql`update enquiries set status = ${status} where id = ${id}`;
    },
    async deleteEnquiry(id) {
      await init();
      await sql`delete from enquiries where id = ${id}`;
    },
    async getContent() {
      await init();
      const rows = await sql`select section, value from site_content`;
      const out: ContentOverrides = {};
      for (const r of rows) out[String(r.section)] = r.value;
      return out;
    },
    async saveContentSection(section, value) {
      await init();
      await sql`insert into site_content (section, value) values (${section}, ${JSON.stringify(value)}::jsonb)
        on conflict (section) do update set value = excluded.value, updated_at = now()`;
    },
  };
}
