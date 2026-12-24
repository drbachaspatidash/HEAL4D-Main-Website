"use client";

import type { ReactNode } from "react";
import { useEnquiry } from "@/components/forms/EnquiryProvider";

interface EnquiryTriggerProps {
  className?: string;
  interest?: string;
  onBeforeOpen?: () => void;
  children: ReactNode;
}

export function EnquiryTrigger({
  className = "button",
  interest,
  onBeforeOpen,
  children,
}: EnquiryTriggerProps) {
  const { openEnquiry } = useEnquiry();

  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      aria-controls="enquiry-dialog"
      onClick={(event) => {
        onBeforeOpen?.();
        openEnquiry(interest, event.currentTarget);
      }}
    >
      {children}
    </button>
  );
}
