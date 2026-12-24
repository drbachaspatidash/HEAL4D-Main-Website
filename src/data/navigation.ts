import type { FooterColumn, NavItem } from "@/types/content";

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "Short courses", href: "/courses" },
  { label: "About us", href: "/about" },
  { label: "For organizations", href: "/organizations" },
  { label: "Resources", href: "/resources" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Learning",
    ariaLabel: "Learning links",
    links: [
      { label: "Coach training", href: "/programs#flagship" },
      { label: "Professional development", href: "/programs#professional" },
      { label: "Short courses", href: "/courses" },
    ],
  },
  {
    heading: "HEAL 4D",
    ariaLabel: "HEAL 4D links",
    links: [
      { label: "About us", href: "/about" },
      { label: "For organizations", href: "/organizations" },
      { label: "Resources", href: "/resources" },
    ],
  },
  {
    heading: "Get in touch",
    ariaLabel: "Get in touch links",
    links: [
      { label: "Program enquiries", href: "/contact" },
      { label: "FAQs", href: "/#faqs" },
      { label: "Events updates", href: "/resources#events" },
    ],
  },
];
