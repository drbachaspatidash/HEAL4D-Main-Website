import type { ProgramItem } from "@/types/content";

export const PROGRAMS: ProgramItem[] = [
  {
    id: "flagship",
    icon: "graduation-cap",
    level: "Core program",
    title: "Health & Wellness Coach Training",
    summary:
      "Build a strong foundation in coaching conversations, lifestyle awareness and sustainable habit development.",
    href: "/programs#flagship",
    featured: true,
    audience:
      "Aspiring coaches, health professionals and people exploring a new career.",
    topics: [
      "Coaching mindset and ethical practice",
      "Health and wellbeing foundations",
      "Listening, goal setting and accountability",
      "Guided coaching exercises",
    ],
    interestValue: "Health & Wellness Coach Training",
    note: "Duration, fees, assessment and credentials: pending confirmation.",
  },
  {
    id: "national",
    icon: "badge-check",
    level: "Advanced pathway",
    title: "National Pathway Preparation",
    summary:
      "Deepen professional coaching competencies and explore requirements for relevant national qualifications.",
    href: "/programs#national",
    audience:
      "Learners looking to advance their professional practice in India.",
    topics: [
      "Structured coaching methods",
      "Applied behaviour-change frameworks",
      "Coaching case discussions",
      "Preparation for relevant national pathways",
    ],
    interestValue: "National Pathway Preparation",
    note: "Duration, fees, assessment and credentials: pending confirmation.",
  },
  {
    id: "professional",
    icon: "briefcase",
    level: "Professional pathway",
    title: "Professional Coach Development",
    summary:
      "Strengthen your practical skills for client-centred coaching in healthcare and wellness settings.",
    href: "/programs#professional",
    audience:
      "Health and wellness practitioners seeking more structured coaching capabilities.",
    topics: [
      "Professional boundaries and ethics",
      "Client discovery and goal planning",
      "Practice-based skills development",
      "Working within multidisciplinary teams",
    ],
    interestValue: "Professional Coach Development",
    note: "Duration, fees, assessment and credentials: pending confirmation.",
  },
  {
    id: "global",
    icon: "globe",
    level: "Global pathway",
    title: "Global Pathway Preparation",
    summary:
      "Explore internationally relevant coaching competencies and plan your next professional steps.",
    href: "/programs#global",
    audience:
      "Practitioners interested in broadening their coaching practice internationally.",
    topics: [
      "Coaching standards and ethics",
      "Cultural awareness and communication",
      "Practice and reflection",
      "Exploration of external qualification requirements",
    ],
    interestValue: "Global Pathway Preparation",
    note: "Duration, fees, assessment and credentials: pending confirmation.",
  },
];
