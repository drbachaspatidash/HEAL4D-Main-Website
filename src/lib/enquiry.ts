import {
  sanitizeAttributionObject,
  type AttributionPayload,
} from "@/lib/utm";
import type {
  EnquiryApiPayload,
  EnquiryFieldErrors,
  EnquiryFieldName,
  EnquiryFormValues,
  EnquirySourceForm,
  EnquirySubmissionResult,
  VerifiedEnquiryPersistenceData,
} from "@/types/enquiry";

export const ENQUIRY_API_ENDPOINT = "/api/signup";
export const ENQUIRY_REQUEST_TIMEOUT_MS = 15_000;

const KNOWN_FIELD_NAMES: readonly EnquiryFieldName[] = [
  "name",
  "phone",
  "email",
  "interest",
];

const DEFAULT_SUCCESS_MESSAGE =
  "Thank you. Your HEAL 4D enquiry has been saved.";
const DEFAULT_HONEYPOT_MESSAGE =
  "Thank you. Your enquiry has been received.";
const DEFAULT_VALIDATION_MESSAGE =
  "Please check your enquiry details and try again.";
const DEFAULT_CONFLICT_MESSAGE =
  "Email address and mobile number are already associated with different profiles. Please check your details and try again.";
const DEFAULT_UNAVAILABLE_MESSAGE =
  "Enquiry service is temporarily unavailable. Please try again shortly.";
const DEFAULT_TIMEOUT_MESSAGE =
  "The request timed out. Please check your connection and try again.";
const DEFAULT_NETWORK_MESSAGE =
  "Unable to reach the server. Please check your internet connection and try again.";
const DEFAULT_SERVER_MESSAGE =
  "Something went wrong while submitting your enquiry. Please try again shortly.";
const DEFAULT_MALFORMED_MESSAGE =
  "We could not confirm your submission. Please try again.";

export interface SubmitEnquiryOptions {
  values: Readonly<EnquiryFormValues>;
  sourceForm: EnquirySourceForm;
  route: string;
  attribution?: AttributionPayload;
  timeoutMs?: number;
}

function normalizeRoutePathname(rawRoute: string): string {
  const trimmed = rawRoute.trim();
  if (!trimmed) {
    return "/";
  }
  const withoutQueryOrHash = trimmed.split(/[?#]/, 1)[0] ?? "";
  if (!withoutQueryOrHash) {
    return "/";
  }
  const withLeadingSlash = withoutQueryOrHash.startsWith("/")
    ? withoutQueryOrHash
    : `/${withoutQueryOrHash}`;
  return withLeadingSlash.slice(0, 256);
}

export function buildEnquiryApiPayload({
  values,
  sourceForm,
  route,
  attribution,
}: Omit<SubmitEnquiryOptions, "timeoutMs">): EnquiryApiPayload {
  const cleanAttribution = sanitizeAttributionObject(attribution);

  return {
    name: values.name.trim(),
    phone: values.phone.trim(),
    email: values.email.trim(),
    interest: values.interest.trim(),
    website: values.website,
    sourceForm,
    route: normalizeRoutePathname(route),
    ...cleanAttribution,
  };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function parseVerifiedPersistenceData(
  status: number,
  body: Record<string, unknown>
): VerifiedEnquiryPersistenceData | null {
  if (status !== 200 && status !== 201) {
    return null;
  }

  if (body.success !== true || !isPlainRecord(body.data)) {
    return null;
  }

  const data = body.data;
  const ignored = data.ignored;
  const userStatus = data.userStatus;
  const enquiryId = data.enquiryId;
  const userId = data.userId;

  if (ignored !== false) {
    return null;
  }

  if (userStatus !== "new" && userStatus !== "existing") {
    return null;
  }

  if (typeof enquiryId !== "string" || enquiryId.trim().length === 0) {
    return null;
  }

  if (typeof userId !== "string" || userId.trim().length === 0) {
    return null;
  }

  return {
    ignored: false,
    userStatus,
    enquiryId: enquiryId.trim(),
    userId: userId.trim(),
  };
}

function isHoneypotAcceptedResponse(
  status: number,
  body: Record<string, unknown>
): boolean {
  if (status !== 200 || body.success !== true || !isPlainRecord(body.data)) {
    return false;
  }
  return body.data.accepted === true && body.data.ignored !== false;
}

function extractSafeFieldErrors(rawErrors: unknown): EnquiryFieldErrors {
  if (!isPlainRecord(rawErrors)) {
    return {};
  }

  const fieldErrors: EnquiryFieldErrors = {};
  for (const field of KNOWN_FIELD_NAMES) {
    const val = rawErrors[field];
    if (typeof val === "string" && val.trim().length > 0) {
      fieldErrors[field] = val.trim().slice(0, 200);
    }
  }
  return fieldErrors;
}

function extractSafeServerMessage(
  body: Record<string, unknown>,
  fallback: string
): string {
  const msg = body.message;
  if (typeof msg !== "string") {
    return fallback;
  }
  const trimmed = msg.trim();
  if (!trimmed || trimmed.length > 240) {
    return fallback;
  }
  // Never display raw internal/database error hints if an unexpected string leaks.
  if (/(mongo|mongoose|econn|stack|syntaxerror|typeerror)/i.test(trimmed)) {
    return fallback;
  }
  return trimmed;
}

export async function submitEnquiry(
  options: SubmitEnquiryOptions
): Promise<EnquirySubmissionResult> {
  const payload = buildEnquiryApiPayload(options);
  const timeoutMs = options.timeoutMs ?? ENQUIRY_REQUEST_TIMEOUT_MS;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeoutMs);

  let response: Response;
  try {
    response = await fetch(ENQUIRY_API_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (error: unknown) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return {
        status: "timeout",
        message: DEFAULT_TIMEOUT_MESSAGE,
      };
    }
    if (error instanceof Error && error.name === "AbortError") {
      return {
        status: "timeout",
        message: DEFAULT_TIMEOUT_MESSAGE,
      };
    }
    return {
      status: "network_error",
      message: DEFAULT_NETWORK_MESSAGE,
    };
  } finally {
    clearTimeout(timeoutId);
  }

  let rawBody: unknown;
  try {
    rawBody = await response.json();
  } catch {
    return {
      status: "malformed_response",
      message: DEFAULT_MALFORMED_MESSAGE,
    };
  }

  if (!isPlainRecord(rawBody)) {
    return {
      status: "malformed_response",
      message: DEFAULT_MALFORMED_MESSAGE,
    };
  }

  const verifiedData = parseVerifiedPersistenceData(response.status, rawBody);
  if (verifiedData) {
    return {
      status: "verified_saved",
      message: extractSafeServerMessage(rawBody, DEFAULT_SUCCESS_MESSAGE),
      data: verifiedData,
    };
  }

  if (isHoneypotAcceptedResponse(response.status, rawBody)) {
    return {
      status: "honeypot_ignored",
      message: extractSafeServerMessage(rawBody, DEFAULT_HONEYPOT_MESSAGE),
    };
  }

  const code = typeof rawBody.code === "string" ? rawBody.code : "";

  if (response.status === 400 || code === "VALIDATION_ERROR") {
    return {
      status: "validation_error",
      message: extractSafeServerMessage(rawBody, DEFAULT_VALIDATION_MESSAGE),
      fieldErrors: extractSafeFieldErrors(rawBody.errors),
    };
  }

  if (response.status === 409 || code === "IDENTITY_CONFLICT") {
    return {
      status: "identity_conflict",
      message: extractSafeServerMessage(rawBody, DEFAULT_CONFLICT_MESSAGE),
    };
  }

  if (response.status === 503 || code === "SERVICE_UNAVAILABLE") {
    return {
      status: "service_unavailable",
      message: extractSafeServerMessage(rawBody, DEFAULT_UNAVAILABLE_MESSAGE),
    };
  }

  if (response.status >= 500) {
    return {
      status: "server_error",
      message: DEFAULT_SERVER_MESSAGE,
    };
  }

  return {
    status: "malformed_response",
    message: DEFAULT_MALFORMED_MESSAGE,
  };
}
