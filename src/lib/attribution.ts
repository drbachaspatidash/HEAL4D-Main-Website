/**
 * Future UTM and attribution integration architecture (INACTIVE).
 *
 * No tracking, cookies, storage persistence, or third-party analytics are active
 * in this frontend preview phase.
 *
 * Integration checklist once HEAL 4D approves its tracking policy and backend contract:
 * 1. Configure the client-approved allowlist of URL parameters (e.g. utm_source,
 *    utm_medium, utm_campaign, utm_content, utm_term, and any approved click IDs).
 * 2. Define the approved storage key and retention policy (session-scoped only,
 *    never storing PII).
 * 3. Mount a lightweight client-side attribution capture component inside the
 *    root layout to sanitize and persist allowlisted parameters.
 * 4. Attach sanitized attribution fields to the confirmed enquiry API payload
 *    inside `src/lib/enquiry.ts`.
 * 5. Clear stored attribution state only after a verified backend 2xx success.
 */

export interface AttributionSnapshot {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  [approvedClickId: string]: string | undefined;
}

export function getApprovedAttributionSnapshot(): AttributionSnapshot | null {
  return null;
}

export function clearApprovedAttribution(): void {
  // Intentionally inactive until client approval and backend integration.
}
