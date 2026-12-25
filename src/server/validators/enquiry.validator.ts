import { z } from 'zod';
import { normalizeIndianPhone, validateEnquiryForm } from '@/lib/validation';
import {
  DEFAULT_COUNTRY_CODE,
  DEFAULT_ROUTE,
  DEFAULT_TIMEZONE,
  ENQUIRY_FORM_SOURCES,
  UTM_KEYS,
  UTM_MAX_VALUE_LENGTH,
  type EnquiryFormSource,
  type UtmKey,
  type UtmParams,
} from '@/server/config/constants';
import {
  ENQUIRY_INTEREST_OPTIONS,
  type EnquiryInterest,
} from '@/types/enquiry';

const UtmOptionalString = z
  .string()
  .trim()
  .nullish()
  .transform((val) => {
    if (!val) return undefined;
    return val.slice(0, UTM_MAX_VALUE_LENGTH);
  });

const OptionalMetaString = z
  .string()
  .trim()
  .max(256)
  .nullish()
  .transform((val) => val || undefined);

const OptionalProfileString = z
  .string()
  .trim()
  .max(120)
  .nullish()
  .transform((val) => val || undefined);

const EnquiryPayloadSchema = z.object({
  name: z.string().default(''),
  phone: z.string().optional(),
  mobile: z.string().optional(),
  email: z.string().default(''),
  interest: z.string().default(''),
  website: z
    .string()
    .max(500)
    .nullish()
    .transform((val) => val ?? ''),
  profession: OptionalProfileString,
  city: OptionalProfileString,
  sourceForm: z.enum(ENQUIRY_FORM_SOURCES).optional(),
  route: z
    .string()
    .trim()
    .max(256)
    .nullish()
    .transform((val) => val || DEFAULT_ROUTE),
  countryCode: z
    .string()
    .trim()
    .max(10)
    .nullish()
    .transform((val) => val || DEFAULT_COUNTRY_CODE),
  timezone: z
    .string()
    .trim()
    .max(64)
    .nullish()
    .transform((val) => val || DEFAULT_TIMEZONE),
  utm_source: UtmOptionalString,
  utm_medium: UtmOptionalString,
  utm_campaign: UtmOptionalString,
  utm_content: UtmOptionalString,
  utm_term: UtmOptionalString,
  platform: OptionalMetaString,
  gclid: OptionalMetaString,
  fbclid: OptionalMetaString,
  fbp: OptionalMetaString,
  fbc: OptionalMetaString,
  matchtype: OptionalMetaString,
  network: OptionalMetaString,
  device: OptionalMetaString,
  keyword: OptionalMetaString,
  placement: OptionalMetaString,
  campaignid: OptionalMetaString,
  adgroupid: OptionalMetaString,
});

export interface AttributionInputNormalized {
  utm: UtmParams;
  platform?: string;
  gclid?: string;
  fbclid?: string;
  fbp?: string;
  fbc?: string;
  matchtype?: string;
  network?: string;
  device?: string;
  keyword?: string;
  placement?: string;
  campaignid?: string;
  adgroupid?: string;
}

export interface NormalizedEnquirySubmission {
  honeypotTriggered: boolean;
  name: string;
  phone: string;
  email: string;
  interest: EnquiryInterest;
  profession?: string;
  city?: string;
  countryCode: string;
  timezone: string;
  route: string;
  sourceForm?: EnquiryFormSource;
  attribution: AttributionInputNormalized;
}

export type EnquiryValidationResult =
  | { success: true; data: NormalizedEnquirySubmission }
  | { success: false; message: string; errors: Record<string, string> };

/**
 * Strips formatting and optional Indian prefix (+91 / 91 / 0) to a 10-digit mobile number.
 */
export function normalizeIndianPhoneDigits(raw: string): string {
  const compact = normalizeIndianPhone(raw);
  if (compact.startsWith('+91')) {
    return compact.slice(3);
  }
  if (compact.startsWith('91') && compact.length === 12) {
    return compact.slice(2);
  }
  if (compact.startsWith('0') && compact.length === 11) {
    return compact.slice(1);
  }
  return compact;
}

function buildAttributionInput(
  meta: z.infer<typeof EnquiryPayloadSchema>,
): AttributionInputNormalized {
  const utm: UtmParams = {};
  for (const key of UTM_KEYS) {
    const val = meta[key as UtmKey];
    if (val) {
      utm[key] = val;
    }
  }

  return {
    utm,
    platform: meta.platform,
    gclid: meta.gclid,
    fbclid: meta.fbclid,
    fbp: meta.fbp,
    fbc: meta.fbc,
    matchtype: meta.matchtype,
    network: meta.network,
    device: meta.device,
    keyword: meta.keyword,
    placement: meta.placement,
    campaignid: meta.campaignid,
    adgroupid: meta.adgroupid,
  };
}

function formatZodIssues(issues: z.ZodIssue[]): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of issues) {
    const path = issue.path.join('.') || 'form';
    if (!fieldErrors[path]) {
      fieldErrors[path] = issue.message;
    }
  }
  return fieldErrors;
}

/**
 * Validates and normalizes HEAL 4D enquiry payloads using the shared rules
 * in src/lib/validation.ts (name, Indian mobile, email, approved interest, honeypot).
 */
export function validateEnquirySubmissionPayload(
  rawBody: unknown,
): EnquiryValidationResult {
  if (typeof rawBody !== 'object' || rawBody === null || Array.isArray(rawBody)) {
    return {
      success: false,
      message: 'Please check your enquiry details and try again.',
      errors: { form: 'Request body must be a JSON object.' },
    };
  }

  const parsed = EnquiryPayloadSchema.safeParse(rawBody);
  if (!parsed.success) {
    return {
      success: false,
      message: 'Please check your enquiry details and try again.',
      errors: formatZodIssues(parsed.error.issues),
    };
  }

  const data = parsed.data;
  const attribution = buildAttributionInput(data);

  if (data.website.trim().length > 0) {
    return {
      success: true,
      data: {
        honeypotTriggered: true,
        name: '',
        phone: '',
        email: '',
        interest: ENQUIRY_INTEREST_OPTIONS[0],
        countryCode: data.countryCode,
        timezone: data.timezone,
        route: data.route,
        sourceForm: data.sourceForm,
        attribution,
      },
    };
  }

  const rawPhone = data.phone ?? data.mobile ?? '';
  const canonicalPhone = normalizeIndianPhoneDigits(rawPhone);

  const formValidation = validateEnquiryForm({
    name: data.name,
    phone: canonicalPhone,
    email: data.email,
    interest: data.interest,
    website: data.website,
  });

  if (!formValidation.isValid) {
    const fieldErrors: Record<string, string> = {};
    for (const [key, value] of Object.entries(formValidation.errors)) {
      if (value) {
        fieldErrors[key] = value;
      }
    }
    return {
      success: false,
      message: 'Please check your enquiry details and try again.',
      errors: fieldErrors,
    };
  }

  return {
    success: true,
    data: {
      honeypotTriggered: false,
      name: data.name.trim(),
      phone: canonicalPhone,
      email: data.email.trim().toLowerCase(),
      interest: data.interest.trim() as EnquiryInterest,
      profession: data.profession,
      city: data.city,
      countryCode: data.countryCode,
      timezone: data.timezone,
      route: data.route,
      sourceForm: data.sourceForm,
      attribution,
    },
  };
}
