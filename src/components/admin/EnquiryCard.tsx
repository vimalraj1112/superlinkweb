import { Mail, MessageCircle, Phone } from "lucide-react";
import type { Enquiry } from "@/lib/store/types";
import { DeleteEnquiry, StatusSelect } from "./EnquiryControls";

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

/** One enquiry, with quick call / WhatsApp / email actions. */
export default function EnquiryCard({ e }: { e: Enquiry }) {
  const digits = e.phone.replace(/\D/g, "");
  const wa = digits.length === 10 ? `91${digits}` : digits;
  return (
    <article className="rounded-2xl border border-line bg-white p-6 shadow-[0_10px_26px_-14px_rgba(11,21,51,.18)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[18px] font-bold">{e.name}{e.company && <span className="font-medium text-muted"> · {e.company}</span>}</h3>
          <p className="mt-1 text-[13.5px] text-muted">{when(e.createdAt)} · <span className="font-semibold text-navy">{e.topic}</span></p>
        </div>
        <div className="flex items-center gap-1">
          <StatusSelect id={e.id} status={e.status} />
          <DeleteEnquiry id={e.id} name={e.name} />
        </div>
      </div>
      {e.message && <p className="mt-4 whitespace-pre-line rounded-xl bg-mist p-4 text-[15px] leading-relaxed text-ink">{e.message}</p>}
      <div className="mt-4 flex flex-wrap gap-2 text-[14px]">
        <a href={`tel:${e.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 font-medium text-ink hover:border-navy hover:text-navy"><Phone className="size-4" />{e.phone}</a>
        <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 font-medium text-ink hover:border-green hover:text-[#2f7d0e]"><MessageCircle className="size-4" />WhatsApp</a>
        {e.email && <a href={`mailto:${e.email}`} className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 font-medium text-ink hover:border-navy hover:text-navy"><Mail className="size-4" />{e.email}</a>}
      </div>
    </article>
  );
}
