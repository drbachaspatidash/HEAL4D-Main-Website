import type { AttributionPayload } from "@/lib/utm";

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

export type EnquirySourceForm = "lead" | "popup";

export interface EnquiryFormValues {
  name: string;
  phone: string;
  email: string;
  interest: string;
  website: string; // Honeypot field
}

export type EnquiryFieldName = "name" | "phone" | "email" | "interest";

export type EnquiryFieldErrors = Partial<Record<EnquiryFieldName, string>>;

export interface EnquiryApiPayload extends AttributionPayload {
  name: string;
  phone: string;
  email: string;
  interest: string;
  website: string;
  sourceForm: EnquirySourceForm;
  route: string;
}

export interface VerifiedEnquiryPersistenceData {
  ignored: false;
  userStatus: "new" | "existing";
  enquiryId: string;
  userId: string;
}

export type EnquirySubmissionResult =
  | {
      status: "verified_saved";
      message: string;
      data: VerifiedEnquiryPersistenceData;
    }
  | {
      status: "honeypot_ignored";
      message: string;
    }
  | {
      status: "validation_error";
      message: string;
      fieldErrors: EnquiryFieldErrors;
    }
  | {
      status: "identity_conflict";
      message: string;
    }
  | {
      status: "service_unavailable";
      message: string;
    }
  | {
      status: "timeout";
      message: string;
    }
  | {
      status: "network_error";
      message: string;
    }
  | {
      status: "server_error";
      message: string;
    }
  | {
      status: "malformed_response";
      message: string;
    };
