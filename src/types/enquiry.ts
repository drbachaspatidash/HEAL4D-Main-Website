export const ENQUIRY_INTEREST_OPTIONS = [
  "General program enquiry",
  "Health & Wellness Coach Training",
  "National Pathway Preparation",
  "Professional Coach Development",
  "Global Pathway Preparation",
  "Wellness Coaching Essentials",
  "Integrative Health & Wellbeing",
  "Ayurveda & Wellbeing",
  "Organizational partnership",
  "Webinars & events",
] as const;

export type EnquiryInterest = (typeof ENQUIRY_INTEREST_OPTIONS)[number];

export interface EnquiryFormValues {
  name: string;
  phone: string;
  email: string;
  interest: string;
  website: string; // Honeypot field
}

export type EnquiryFieldName = "name" | "phone" | "email" | "interest";

export type EnquiryFieldErrors = Partial<Record<EnquiryFieldName, string>>;

export interface EnquirySubmissionResult {
  mode: "demo";
  ok: boolean;
  message: string;
}
