export const ATTRIBUTION_STORAGE_KEY = "heal4d_attribution_v1";
export const ATTRIBUTION_MAX_VALUE_LENGTH = 200;

export const APPROVED_ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "platform",
  "gclid",
  "fbclid",
  "fbp",
  "fbc",
  "matchtype",
  "network",
  "device",
  "keyword",
  "placement",
  "campaignid",
  "adgroupid",
] as const;

export type AttributionKey = (typeof APPROVED_ATTRIBUTION_KEYS)[number];
export type AttributionPayload = Partial<Record<AttributionKey, string>>;

export interface AttributionCaptureContext {
  attribution: AttributionPayload;
  captureSeq: number;
}

let captureSequence = 0;

function sanitizeAttributionValue(raw: unknown): string | undefined {
  if (typeof raw !== "string") {
    return undefined;
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return undefined;
  }
  return trimmed.slice(0, ATTRIBUTION_MAX_VALUE_LENGTH);
}

export function sanitizeAttributionObject(input: unknown): AttributionPayload {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return {};
  }

  const record = input as Record<string, unknown>;
  const sanitized: AttributionPayload = {};

  for (const key of APPROVED_ATTRIBUTION_KEYS) {
    const clean = sanitizeAttributionValue(record[key]);
    if (clean !== undefined) {
      sanitized[key] = clean;
    }
  }

  return sanitized;
}

export function extractAttributionFromSearch(
  search: string | URLSearchParams
): AttributionPayload {
  const params =
    typeof search === "string" ? new URLSearchParams(search) : search;
  const extracted: AttributionPayload = {};

  for (const key of APPROVED_ATTRIBUTION_KEYS) {
    const clean = sanitizeAttributionValue(params.get(key));
    if (clean !== undefined) {
      extracted[key] = clean;
    }
  }

  return extracted;
}

export function hasAttributionValues(payload: AttributionPayload): boolean {
  return Object.keys(payload).length > 0;
}

export function areAttributionsEqual(
  left: AttributionPayload,
  right: AttributionPayload
): boolean {
  for (const key of APPROVED_ATTRIBUTION_KEYS) {
    if (left[key] !== right[key]) {
      return false;
    }
  }
  return true;
}

function getSafeSessionStorage(): Storage | null {
  if (typeof window === "undefined") {
    return null;
  }
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export function readStoredAttribution(): AttributionPayload {
  const storage = getSafeSessionStorage();
  if (!storage) {
    return {};
  }

  let raw: string | null = null;
  try {
    raw = storage.getItem(ATTRIBUTION_STORAGE_KEY);
  } catch {
    return {};
  }

  if (!raw) {
    return {};
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      storage.removeItem(ATTRIBUTION_STORAGE_KEY);
      return {};
    }

    const sanitized = sanitizeAttributionObject(parsed);
    if (!hasAttributionValues(sanitized)) {
      storage.removeItem(ATTRIBUTION_STORAGE_KEY);
      return {};
    }

    return sanitized;
  } catch {
    try {
      storage.removeItem(ATTRIBUTION_STORAGE_KEY);
    } catch {
      // Ignore storage cleanup failures when storage is restricted.
    }
    return {};
  }
}

function writeStoredAttribution(payload: AttributionPayload): void {
  const storage = getSafeSessionStorage();
  if (!storage) {
    return;
  }

  try {
    storage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Gracefully degrade if sessionStorage is unavailable or quota-restricted.
  }
}

/**
 * Captures supported attribution parameters from the current URL query string.
 * - Live URL attribution replaces any previous campaign snapshot wholesale.
 * - Clean URLs (no supported attribution keys) preserve valid stored attribution.
 */
export function captureAttributionFromSearch(
  search: string | URLSearchParams
): AttributionPayload {
  const live = extractAttributionFromSearch(search);

  if (hasAttributionValues(live)) {
    captureSequence += 1;
    writeStoredAttribution(live);
    return live;
  }

  return readStoredAttribution();
}

/**
 * Resolves the effective attribution snapshot for an enquiry submission.
 * Live URL parameters take priority over stored session attribution.
 * Returns a capture sequence token so delayed responses cannot erase newer campaigns.
 */
export function getAttributionForSubmission(
  search?: string | URLSearchParams
): AttributionCaptureContext {
  const liveSearch =
    search !== undefined
      ? search
      : typeof window !== "undefined"
        ? window.location.search
        : "";
  const live = extractAttributionFromSearch(liveSearch);

  if (hasAttributionValues(live)) {
    const stored = readStoredAttribution();
    if (!areAttributionsEqual(stored, live)) {
      captureSequence += 1;
      writeStoredAttribution(live);
    }
    return {
      attribution: live,
      captureSeq: captureSequence,
    };
  }

  return {
    attribution: readStoredAttribution(),
    captureSeq: captureSequence,
  };
}

/**
 * Clears consumed attribution ONLY after verified backend persistence, and ONLY
 * if no newer campaign was captured while the submission request was in flight.
 */
export function clearConsumedAttribution(
  consumed: AttributionCaptureContext
): void {
  if (!hasAttributionValues(consumed.attribution)) {
    return;
  }

  if (captureSequence !== consumed.captureSeq) {
    return;
  }

  const storage = getSafeSessionStorage();
  if (!storage) {
    return;
  }

  const currentStored = readStoredAttribution();
  if (!hasAttributionValues(currentStored)) {
    return;
  }

  if (!areAttributionsEqual(currentStored, consumed.attribution)) {
    return;
  }

  try {
    storage.removeItem(ATTRIBUTION_STORAGE_KEY);
  } catch {
    // Ignore restricted storage errors cleanly.
  }
}
