export type EnquiryStatus = "new" | "contacted" | "closed";

export type Enquiry = {
  id: string;
  createdAt: string; // ISO date
  name: string;
  company: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
  status: EnquiryStatus;
};

export type NewEnquiry = Omit<Enquiry, "id" | "createdAt" | "status">;

/** Edited website content, saved per section (e.g. "company", "faqs"). */
export type ContentOverrides = Record<string, unknown>;

export interface Store {
  addEnquiry(data: NewEnquiry): Promise<Enquiry>;
  listEnquiries(): Promise<Enquiry[]>;
  setEnquiryStatus(id: string, status: EnquiryStatus): Promise<void>;
  deleteEnquiry(id: string): Promise<void>;
  getContent(): Promise<ContentOverrides>;
  saveContentSection(section: string, value: unknown): Promise<void>;
}
