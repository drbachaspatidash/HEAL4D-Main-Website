"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { EnquiryModal } from "@/components/forms/EnquiryModal";

interface EnquiryContextValue {
  isOpen: boolean;
  openEnquiry: (interest?: string, opener?: HTMLElement | null) => void;
  closeEnquiry: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState<string | undefined>(
    undefined
  );
  const [preselectRevision, setPreselectRevision] = useState(0);
  const openerRef = useRef<HTMLElement | null>(null);

  const openEnquiry = useCallback(
    (interest?: string, opener?: HTMLElement | null) => {
      openerRef.current = opener ?? (document.activeElement as HTMLElement | null);
      if (interest) {
        setSelectedInterest(interest);
        setPreselectRevision((rev) => rev + 1);
      }
      setIsOpen(true);
    },
    []
  );

  const closeEnquiry = useCallback(() => {
    setIsOpen(false);
    const opener = openerRef.current;
    openerRef.current = null;
    if (opener && opener.isConnected) {
      opener.focus();
    }
  }, []);

  return (
    <EnquiryContext.Provider value={{ isOpen, openEnquiry, closeEnquiry }}>
      {children}
      <EnquiryModal
        isOpen={isOpen}
        selectedInterest={selectedInterest}
        preselectRevision={preselectRevision}
        onClose={closeEnquiry}
      />
    </EnquiryContext.Provider>
  );
}

export function useEnquiry(): EnquiryContextValue {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }
  return context;
}
