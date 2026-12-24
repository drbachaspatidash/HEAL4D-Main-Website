export type IconName =
  | "chat"
  | "heart-pulse"
  | "target"
  | "badge-check"
  | "graduation-cap"
  | "briefcase"
  | "globe"
  | "stethoscope"
  | "leaf"
  | "book-open"
  | "calendar"
  | "check"
  | "play"
  | "pause"
  | "menu"
  | "close";

export interface NavItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  ariaLabel: string;
  links: NavItem[];
}

export interface BenefitItem {
  icon: IconName;
  label: string;
}

export interface ProgramItem {
  id: string;
  icon: IconName;
  level: string;
  title: string;
  summary: string;
  href: string;
  featured?: boolean;
  audience: string;
  topics: string[];
  interestValue: string;
  note: string;
}

export interface AudienceItem {
  icon: IconName;
  title: string;
  description: string;
}

export interface CourseItem {
  id: string;
  icon: IconName;
  level: string;
  title: string;
  summary: string;
  href: string;
  topics: string[];
  interestValue: string;
  note: string;
}

export interface ResourceItem {
  id: string;
  icon: IconName;
  title: string;
  summary: string;
  href: string;
  paragraphs: string[];
  ctaLabel?: string;
  ctaInterest?: string;
}

export interface PartnershipItem {
  icon: IconName;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
