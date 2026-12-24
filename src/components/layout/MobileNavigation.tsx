"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useEnquiry } from "@/components/forms/EnquiryProvider";
import { EnquiryTrigger } from "@/components/forms/EnquiryTrigger";
import { Navigation } from "@/components/layout/Navigation";
import { Icon } from "@/components/ui/Icon";

export function MobileNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const { isOpen: isDialogOpen } = useEnquiry();

  const isMenuVisible = menuOpen && !isDialogOpen;

  const closeMenu = useCallback((restoreFocus = false) => {
    setMenuOpen(false);
    document.body.classList.remove("locked");
    if (restoreFocus) {
      toggleRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    if (!isMenuVisible) {
      document.body.classList.remove("locked");
      return;
    }

    document.body.classList.add("locked");
    firstLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu(true);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 901px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeMenu(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleViewportChange);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleViewportChange);
      document.body.classList.remove("locked");
    };
  }, [isMenuVisible, closeMenu]);

  const handleToggle = () => {
    if (isMenuVisible) {
      closeMenu(true);
    } else {
      setMenuOpen(true);
    }
  };

  return (
    <>
      <Navigation
        isOpen={isMenuVisible}
        onNavigate={() => closeMenu(false)}
        firstLinkRef={firstLinkRef}
      />
      <div className="header-actions">
        <EnquiryTrigger
          className="button small"
          onBeforeOpen={() => closeMenu(false)}
        >
          Talk to us
        </EnquiryTrigger>
        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-controls="navlinks"
          aria-expanded={isMenuVisible}
          aria-label={isMenuVisible ? "Close navigation" : "Open navigation"}
          onClick={handleToggle}
        >
          <Icon name={isMenuVisible ? "close" : "menu"} />
        </button>
      </div>
    </>
  );
}
