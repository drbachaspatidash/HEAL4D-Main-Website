"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { RefObject } from "react";
import { MAIN_NAV_ITEMS } from "@/data/navigation";

interface NavigationProps {
  isOpen: boolean;
  onNavigate: () => void;
  firstLinkRef: RefObject<HTMLAnchorElement | null>;
}

export function Navigation({
  isOpen,
  onNavigate,
  firstLinkRef,
}: NavigationProps) {
  const pathname = usePathname();

  return (
    <nav
      className={isOpen ? "navlinks open" : "navlinks"}
      aria-label="Main navigation"
      id="navlinks"
    >
      {MAIN_NAV_ITEMS.map((item, index) => {
        const isCurrent =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            ref={index === 0 ? firstLinkRef : undefined}
            href={item.href}
            aria-current={isCurrent ? "page" : undefined}
            onClick={onNavigate}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
