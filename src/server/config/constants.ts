export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

export const ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  DATABASE_ERROR: 'DATABASE_ERROR',
  IDENTITY_CONFLICT: 'IDENTITY_CONFLICT',
  SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
} as const;

export const USER_STATUSES = ['ACTIVE', 'DELETED', 'ONHOLD'] as const;
export type UserStatus = (typeof USER_STATUSES)[number];

export const ENQUIRY_FORM_SOURCES = ['lead', 'popup'] as const;
export type EnquiryFormSource = (typeof ENQUIRY_FORM_SOURCES)[number];

export const DEFAULT_COUNTRY_CODE = '+91';
export const DEFAULT_TIMEZONE = 'Asia/Kolkata';
export const DEFAULT_ROUTE = '/';

export const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type UtmParams = Partial<Record<UtmKey, string>>;

export const UTM_MAX_VALUE_LENGTH = 256;
