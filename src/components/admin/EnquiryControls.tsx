"use client";

import { Trash2 } from "lucide-react";
import { deleteEnquiry, setEnquiryStatus } from "@/app/admin/actions";
import type { EnquiryStatus } from "@/lib/store/types";

const styles: Record<EnquiryStatus, string> = {
  new: "border-amber-300 bg-amber-50 text-amber-900",
  contacted: "border-blue-300 bg-blue-50 text-blue-900",
  closed: "border-green-300 bg-green-50 text-green-900",
};

export function StatusSelect({ id, status }: { id: string; status: EnquiryStatus }) {
  return (
    <form action={setEnquiryStatus}>
      <input type="hidden" name="id" value={id} />
      <select
        name="status"
        defaultValue={status}
        aria-label="Enquiry status"
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className={`rounded-full border px-3 py-1.5 text-[13px] font-semibold outline-none ${styles[status]}`}
      >
        <option value="new">New</option>
        <option value="contacted">Contacted</option>
        <option value="closed">Closed</option>
      </select>
    </form>
  );
}

export function DeleteEnquiry({ id, name }: { id: string; name: string }) {
  return (
    <form
      action={deleteEnquiry}
      onSubmit={(e) => {
        if (!confirm(`Delete the enquiry from ${name}? This cannot be undone.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="grid size-9 place-items-center rounded-lg text-muted transition-colors hover:bg-red-50 hover:text-red-700" aria-label={`Delete enquiry from ${name}`}>
        <Trash2 className="size-4" />
      </button>
    </form>
  );
}
