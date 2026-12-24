"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Icon } from "@/components/ui/Icon";

interface EnquiryModalProps {
  isOpen: boolean;
  selectedInterest?: string;
  preselectRevision: number;
  onClose: () => void;
}

export function EnquiryModal({
  isOpen,
  selectedInterest,
  preselectRevision,
  onClose,
}: EnquiryModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      document.body.classList.add("dialog-open");
      nameInputRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
      document.body.classList.remove("dialog-open");
    }

    return () => {
      document.body.classList.remove("dialog-open");
    };
  }, [isOpen]);

  const handleDialogClose = () => {
    document.body.classList.remove("dialog-open");
    onClose();
  };

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || event.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();
    const clickedOutside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (clickedOutside) {
      dialog.close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="enquiry-dialog"
      className="enquiry-dialog"
      aria-labelledby="dialog-title"
      onClose={handleDialogClose}
      onClick={handleBackdropClick}
    >
      <div className="dialog-inner">
        <div className="dialog-head">
          <div>
            <span className="eyebrow">Admissions &amp; enquiries</span>
            <h2 id="dialog-title">Let’s talk about your goals.</h2>
            <p>
              Tell us a little about yourself and the program you’re exploring.
            </p>
          </div>
          <button
            type="button"
            className="dialog-close"
            aria-label="Close enquiry form"
            onClick={() => dialogRef.current?.close()}
          >
            <Icon name="close" />
          </button>
        </div>

        <EnquiryForm
          idPrefix="popup"
          preselectedInterest={selectedInterest}
          preselectRevision={preselectRevision}
          nameInputRef={nameInputRef}
        />
      </div>
    </dialog>
  );
}
