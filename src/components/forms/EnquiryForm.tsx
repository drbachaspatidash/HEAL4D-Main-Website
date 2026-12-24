"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type RefObject,
} from "react";
import { submitEnquiry } from "@/lib/enquiry";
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
} from "@/types/enquiry";

interface EnquiryFormProps {
  idPrefix: "lead" | "popup";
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
  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_VALUES);
  const [interestTouched, setInterestTouched] = useState(false);
  const [appliedRevision, setAppliedRevision] = useState(0);
  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const localNameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const interestRef = useRef<HTMLSelectElement | null>(null);
  const submitCooldownRef = useRef<number | null>(null);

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
    }
  }

  const effectiveInterest = interestTouched
    ? values.interest
    : values.interest || urlSuggestedInterest;

  useEffect(() => {
    return () => {
      if (submitCooldownRef.current !== null) {
        window.clearTimeout(submitCooldownRef.current);
      }
    };
  }, []);

  const handleFieldChange = (field: EnquiryFieldName, nextValue: string) => {
    if (field === "interest") {
      setInterestTouched(true);
    }
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    setStatus("");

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
    if (isSubmitting) return;

    setStatus("");

    if (values.website.trim().length > 0) {
      return;
    }

    const trimmedValues: EnquiryFormValues = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      interest: effectiveInterest,
      website: values.website,
    };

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

    setErrors({});
    setIsSubmitting(true);

    try {
      const result = await submitEnquiry(trimmedValues);
      setStatus(result.message);
    } finally {
      submitCooldownRef.current = window.setTimeout(() => {
        setIsSubmitting(false);
        submitCooldownRef.current = null;
      }, 350);
    }
  };

  return (
    <form className="enquiry-form" noValidate onSubmit={handleSubmit}>
      <h3>Request program information</h3>
      <p className="form-note">
        UI demo only. No details are sent or stored.{" "}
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

      <button className="button" type="submit" disabled={isSubmitting}>
        Request information
      </button>
      <p className="form-status" role="status" aria-live="polite">
        {status}
      </p>
    </form>
  );
}
