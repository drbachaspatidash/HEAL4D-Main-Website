import type {
  AudienceItem,
  BenefitItem,
  PartnershipItem,
} from "@/types/content";

export const SITE_META = {
  brandName: "HEAL 4D",
  defaultTitle: "Health & Wellness Coach Education | HEAL 4D",
  defaultDescription:
    "Explore HEAL 4D health and wellness coaching education, learning pathways and organization training.",
  footerTagline:
    "Education for a more personal, holistic and human approach to health and wellbeing.",
  copyright: "© 2026 HEAL 4D",
  previewDisclaimer:
    "Concept preview · Program information, contacts and policies pending confirmation.",
} as const;

export const HERO_BENEFITS: BenefitItem[] = [
  { icon: "heart-pulse", label: "Whole-person wellbeing" },
  { icon: "target", label: "Behaviour-change skills" },
  { icon: "badge-check", label: "Applied coaching practice" },
  { icon: "graduation-cap", label: "Professional development" },
];

export const ABOUT_CHECKLIST: string[] = [
  "Health and wellbeing foundations",
  "Practical coaching conversations",
  "Behaviour-change frameworks",
  "Ethical, person-centred practice",
  "Learning resources and reflection",
  "Career-focused skill development",
];

export const AUDIENCE_ITEMS: AudienceItem[] = [
  {
    icon: "stethoscope",
    title: "Healthcare professionals",
    description:
      "Bring coaching-based communication into your existing professional practice.",
  },
  {
    icon: "leaf",
    title: "Nutrition & fitness professionals",
    description:
      "Build supportive skills for sustainable lifestyle conversations.",
  },
  {
    icon: "briefcase",
    title: "Career explorers",
    description:
      "Explore a new direction in the health and wellness sector.",
  },
  {
    icon: "heart-pulse",
    title: "Wellness enthusiasts",
    description:
      "Build a practical understanding of people-centred wellbeing.",
  },
];

export const CAREER_PRACTICE_ITEMS: string[] = [
  "Individual coaching",
  "Group coaching",
  "Wellness workshops",
  "Workplace programmes",
  "Educational content",
  "Wellness retreats",
];

export const CAREER_INDUSTRY_ITEMS: string[] = [
  "Healthcare and clinics",
  "Corporate wellbeing",
  "Digital health",
  "Fitness and nutrition",
  "Wellness centres",
  "Independent practice",
];

export const ORGANIZATION_CHECKLIST: string[] = [
  "Team training and upskilling",
  "Wellbeing programme design",
  "Coaching skills development",
  "Organizational partnerships",
];

export const PARTNERSHIP_POSSIBILITIES: PartnershipItem[] = [
  {
    icon: "target",
    title: "Coach capabilities",
    description:
      "Explore structured development of coaching communication, ethical practice and client-centred skills.",
  },
  {
    icon: "heart-pulse",
    title: "Employee wellbeing",
    description:
      "Discuss educational initiatives that help teams build awareness and purposeful wellbeing habits.",
  },
  {
    icon: "stethoscope",
    title: "Healthcare team training",
    description:
      "Consider ways coaching-based conversations can complement qualified healthcare professionals’ work.",
  },
  {
    icon: "briefcase",
    title: "Custom learning design",
    description:
      "Discuss a proposed learning scope aligned with your organization’s needs and objectives.",
  },
];

export const ENQUIRY_CHECKLIST: string[] = [
  "Explore program options",
  "Discuss eligibility and learning pathways",
  "Request details when available",
];
