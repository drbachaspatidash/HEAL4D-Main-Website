"use client";

import { usePathname } from "next/navigation";
import {
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type RefObject,
} from "react";
import { submitEnquiry } from "@/lib/enquiry";
import {
  clearConsumedAttribution,
  getAttributionForSubmission,
} from "@/lib/utm";
import {
  isApprovedInterest,
  validateEnquiryField,
  validateEnquiryForm,
} from "@/lib/validation";
import {
  ENQUIRY_INTEREST_OPTIONS,
  type EnquiryFieldErrors,
  type EnquiryFieldName,
  type EnquiryFormValues,
  type EnquirySourceForm,
} from "@/types/enquiry";

interface EnquiryFormProps {
  idPrefix: EnquirySourceForm;
  preselectedInterest?: string;
  preselectRevision?: number;
  syncUrlInterest?: boolean;
  nameInputRef?: RefObject<HTMLInputElement | null>;
}

const INITIAL_VALUES: EnquiryFormValues = {
  name: "",
  phone: "",
  email: "",
  interest: "",
  website: "",
};

const FIELD_ORDER: readonly EnquiryFieldName[] = [
  "name",
  "phone",
  "email",
  "interest",
];

function subscribeToUrl(): () => void {
  return () => {};
}

function getServerUrlInterest(): string {
  return "";
}

function getClientUrlInterest(): string {
  const suggested = new URLSearchParams(window.location.search).get("interest");
  return suggested && isApprovedInterest(suggested) ? suggested : "";
}

export function EnquiryForm({
  idPrefix,
  preselectedInterest,
  preselectRevision = 0,
  syncUrlInterest = false,
  nameInputRef,
}: EnquiryFormProps) {
  const pathname = usePathname();

  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_VALUES);
  const [interestTouched, setInterestTouched] = useState(false);
  const [appliedRevision, setAppliedRevision] = useState(0);
  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [status, setStatus] = useState("");
  const [statusIsError, setStatusIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const localNameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const interestRef = useRef<HTMLSelectElement | null>(null);
  const submittingRef = useRef(false);

  const resolvedNameRef = nameInputRef ?? localNameRef;

  const urlSuggestedInterest = useSyncExternalStore(
    subscribeToUrl,
    syncUrlInterest ? getClientUrlInterest : getServerUrlInterest,
    getServerUrlInterest
  );

  if (preselectRevision !== appliedRevision) {
    setAppliedRevision(preselectRevision);
    if (preselectedInterest && isApprovedInterest(preselectedInterest)) {
      setValues((prev) => ({ ...prev, interest: preselectedInterest }));
      setInterestTouched(true);
      setErrors((prev) => ({ ...prev, interest: undefined }));
      setStatus("");
      setStatusIsError(false);
    }
  }

  const effectiveInterest = interestTouched
    ? values.interest
    : values.interest || urlSuggestedInterest;

  const handleFieldChange = (field: EnquiryFieldName, nextValue: string) => {
    if (field === "interest") {
      setInterestTouched(true);
    }
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    setStatus("");
    setStatusIsError(false);

    if (errors[field]) {
      const nextError = validateEnquiryField(field, nextValue);
      setErrors((prev) => ({
        ...prev,
        [field]: nextError || undefined,
      }));
    }
  };

  const focusField = (field: EnquiryFieldName) => {
    switch (field) {
      case "name":
        resolvedNameRef.current?.focus();
        break;
      case "phone":
        phoneRef.current?.focus();
        break;
      case "email":
        emailRef.current?.focus();
        break;
      case "interest":
        interestRef.current?.focus();
        break;
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current || isSubmitting) {
      return;
    }

    setStatus("");
    setStatusIsError(false);

    const trimmedValues: EnquiryFormValues = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      interest: effectiveInterest,
      website: values.website,
    };

    const isHoneypotPopulated = trimmedValues.website.trim().length > 0;

    if (!isHoneypotPopulated) {
      setValues(trimmedValues);
      setInterestTouched(true);

      const validation = validateEnquiryForm(trimmedValues);
      if (!validation.isValid) {
        setErrors(validation.errors);
        if (validation.firstInvalidField) {
          focusField(validation.firstInvalidField);
        }
        return;
      }
    }

    setErrors({});
    submittingRef.current = true;
    setIsSubmitting(true);

    const attributionContext = getAttributionForSubmission();

    try {
      const result = await submitEnquiry({
        values: trimmedValues,
        sourceForm: idPrefix,
        route: pathname || "/",
        attribution: attributionContext.attribution,
      });

      switch (result.status) {
        case "verified_saved": {
          clearConsumedAttribution(attributionContext);
          setValues(INITIAL_VALUES);
          setInterestTouched(true);
          setErrors({});
          setStatus(result.message);
          setStatusIsError(false);
          break;
        }
        case "honeypot_ignored": {
          // Backend anti-spam accepted without persisting: do not treat as saved
          // lead and do not clear any stored UTM attribution.
          setStatus(result.message);
          setStatusIsError(false);
          break;
        }
        case "validation_error": {
          setErrors(result.fieldErrors);
          const firstErrorField = FIELD_ORDER.find(
            (field) => Boolean(result.fieldErrors[field])
          );
          if (firstErrorField) {
            focusField(firstErrorField);
          }
          setStatus(result.message);
          setStatusIsError(true);
          break;
        }
        case "identity_conflict":
        case "service_unavailable":
        case "timeout":
        case "network_error":
        case "server_error":
        case "malformed_response": {
          setStatus(result.message);
          setStatusIsError(true);
          break;
        }
      }
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <form className="enquiry-form" noValidate onSubmit={handleSubmit}>
      <h3>Request program information</h3>
      <p className="form-note">
        <span aria-hidden="true">*</span> Required fields.
      </p>

      <div className="fields">
        <div className="field">
          <label htmlFor={`${idPrefix}-name`}>Full name *</label>
          <input
            ref={resolvedNameRef}
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            maxLength={80}
            autoComplete="name"
            placeholder="Your name"
            required
            value={values.name}
            onChange={(e) => handleFieldChange("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={`${idPrefix}-name-error`}
          />
          <span
            className="error"
            id={`${idPrefix}-name-error`}
            aria-live="polite"
          >
            {errors.name ?? ""}
          </span>
        </div>

        <div className="field">
          <label htmlFor={`${idPrefix}-phone`}>Mobile number *</label>
          <input
            ref={phoneRef}
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            maxLength={16}
            autoComplete="tel"
            placeholder="10-digit mobile number"
            required
            value={values.phone}
            onChange={(e) => handleFieldChange("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={`${idPrefix}-phone-error`}
          />
          <span
            className="error"
            id={`${idPrefix}-phone-error`}
            aria-live="polite"
          >
            {errors.phone ?? ""}
          </span>
        </div>

        <div className="field">
          <label htmlFor={`${idPrefix}-email`}>Email address *</label>
          <input
            ref={emailRef}
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            maxLength={254}
            autoComplete="email"
            placeholder="you@example.com"
            required
            value={values.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={`${idPrefix}-email-error`}
          />
          <span
            className="error"
            id={`${idPrefix}-email-error`}
            aria-live="polite"
          >
            {errors.email ?? ""}
          </span>
        </div>

        <div className="field">
          <label htmlFor={`${idPrefix}-interest`}>I’m interested in *</label>
          <select
            ref={interestRef}
            id={`${idPrefix}-interest`}
            name="interest"
            required
            value={effectiveInterest}
            onChange={(e) => handleFieldChange("interest", e.target.value)}
            aria-invalid={Boolean(errors.interest)}
            aria-describedby={`${idPrefix}-interest-error`}
          >
            <option value="">Select an option</option>
            {ENQUIRY_INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <span
            className="error"
            id={`${idPrefix}-interest-error`}
            aria-live="polite"
          >
            {errors.interest ?? ""}
          </span>
        </div>
      </div>

      <div className="honey" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Leave this empty</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, website: e.target.value }))
          }
        />
      </div>

      <button
        className="button"
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
      >
        {isSubmitting ? "Submitting..." : "Request information"}
      </button>
      <p
        className={statusIsError ? "form-status is-error" : "form-status"}
        role="status"
        aria-live="polite"
      >
        {status}
      </p>
    </form>
  );
}
