import type {
  EnquiryFormValues,
  EnquirySubmissionResult,
} from "@/types/enquiry";

export const DEMO_SUBMISSION_MESSAGE =
  "Demo validation passed. No information was sent or saved.";

/**
 * Isolated enquiry submission boundary.
 *
 * Current phase: Frontend-only preview.
 * - Never sends network requests or persists personal data in browser storage.
 * - Never logs personal form fields.
 * - Replace this implementation only after the official HEAL 4D backend API
 *   contract (endpoint, payload schema, auth/rate-limiting, and response format)
 *   is confirmed by the client and backend engineer.
 */
export async function submitEnquiry(
  values: Readonly<EnquiryFormValues>
): Promise<EnquirySubmissionResult> {
  // Honeypot check: silently no-op if a bot populates the hidden field.
  if (values.website.trim().length > 0) {
    return {
      mode: "demo",
      ok: false,
      message: "",
    };
  }

  return {
    mode: "demo",
    ok: true,
    message: DEMO_SUBMISSION_MESSAGE,
  };
}
