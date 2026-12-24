import {
  ENQUIRY_INTEREST_OPTIONS,
  type EnquiryFieldErrors,
  type EnquiryFieldName,
  type EnquiryFormValues,
} from "@/types/enquiry";

const FIELD_LABELS: Record<EnquiryFieldName, string> = {
  name: "your name",
  phone: "your mobile number",
  email: "your email address",
  interest: "your area of interest",
};

// Supports Unicode letters and combining marks (including Indian names) plus standard name punctuation.
const NAME_REGEX = /^[\p{L}\p{M}][\p{L}\p{M} .'’-]{1,79}$/u;

// Supports 10-digit Indian mobile numbers starting with 6-9, with optional +91 prefix.
const INDIAN_MOBILE_REGEX = /^(?:\+91[\s-]?)?[6-9]\d{9}$/;

// Standard structural email check (max 254 characters per RFC 5321).
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_INTERESTS: ReadonlySet<string> = new Set(ENQUIRY_INTEREST_OPTIONS);

export function isApprovedInterest(value: string): boolean {
  return ALLOWED_INTERESTS.has(value);
}

export function normalizeIndianPhone(value: string): string {
  return value.trim().replace(/[ ()-]/g, "");
}

export function validateEnquiryField(
  field: EnquiryFieldName,
  rawValue: string
): string {
  const value = rawValue.trim();

  if (!value) {
    return `Please enter or select ${FIELD_LABELS[field]}.`;
  }

  switch (field) {
    case "name": {
      if (value.length < 2 || value.length > 80 || !NAME_REGEX.test(value)) {
        return "Enter a valid name (2–80 characters).";
      }
      return "";
    }
    case "phone": {
      const normalized = normalizeIndianPhone(value);
      if (!INDIAN_MOBILE_REGEX.test(normalized)) {
        return "Enter a valid 10-digit Indian mobile number.";
      }
      return "";
    }
    case "email": {
      if (value.length > 254 || !EMAIL_REGEX.test(value)) {
        return "Enter a valid email address.";
      }
      return "";
    }
    case "interest": {
      if (!ALLOWED_INTERESTS.has(value)) {
        return "Please enter or select your area of interest.";
      }
      return "";
    }
  }
}

export function validateEnquiryForm(values: EnquiryFormValues): {
  isValid: boolean;
  errors: EnquiryFieldErrors;
  firstInvalidField: EnquiryFieldName | null;
} {
  const fieldOrder: EnquiryFieldName[] = ["name", "phone", "email", "interest"];
  const errors: EnquiryFieldErrors = {};
  let firstInvalidField: EnquiryFieldName | null = null;

  for (const field of fieldOrder) {
    const error = validateEnquiryField(field, values[field]);
    if (error) {
      errors[field] = error;
      if (!firstInvalidField) {
        firstInvalidField = field;
      }
    }
  }

  return {
    isValid: firstInvalidField === null,
    errors,
    firstInvalidField,
  };
}
