export type LeadType = "quote" | "demo" | "brochure";
export type LeadStatus = "New" | "Contacted" | "Quoted" | "Won" | "Lost";

export const LEAD_STATUSES: LeadStatus[] = [
  "New",
  "Contacted",
  "Quoted",
  "Won",
  "Lost",
];

export interface LeadRecord {
  id: string;
  type: LeadType;
  status: LeadStatus;
  name: string;
  phone: string;
  email?: string;
  businessType?: string;
  services?: string[];
  budgetRange?: string;
  message?: string;
  attachmentName?: string;
  attachmentSize?: number;
  preferredDate?: string;
  preferredSlot?: string;
  wizardSummary?: string;
  sourcePage?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateLeadInput {
  type: LeadType;
  name: string;
  phone: string;
  email?: string;
  businessType?: string;
  services?: string[];
  budgetRange?: string;
  message?: string;
  attachmentName?: string;
  attachmentSize?: number;
  preferredDate?: string;
  preferredSlot?: string;
  wizardSummary?: string;
  sourcePage?: string;
}
