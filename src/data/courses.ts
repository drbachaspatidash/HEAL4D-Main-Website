import type { CourseItem } from "@/types/content";

export const COURSES: CourseItem[] = [
  {
    id: "essentials",
    icon: "book-open",
    level: "Foundational learning",
    title: "Wellness Coaching Essentials",
    summary:
      "Learn the building blocks of supportive conversations and behaviour change.",
    href: "/courses#essentials",
    topics: [
      "Introduction to the role of a coach",
      "Active listening and open questions",
      "Goal-setting and habit support",
    ],
    interestValue: "Wellness Coaching Essentials",
    note: "Format, fees, access duration and completion details: pending confirmation.",
  },
  {
    id: "integrative",
    icon: "heart-pulse",
    level: "Holistic learning",
    title: "Integrative Health & Wellbeing",
    summary:
      "Explore how daily routines, environment and wellbeing connect across the whole person.",
    href: "/courses#integrative",
    topics: [
      "A whole-person view of wellbeing",
      "Lifestyle and environmental factors",
      "Reflective practices and goal planning",
    ],
    interestValue: "Integrative Health & Wellbeing",
    note: "Format, fees, access duration and completion details: pending confirmation.",
  },
  {
    id: "ayurveda",
    icon: "leaf",
    level: "Traditional wellness",
    title: "Ayurveda & Wellbeing",
    summary:
      "Explore traditional approaches to mindful daily routines and wellbeing in an educational context.",
    href: "/courses#ayurveda",
    topics: [
      "Introduction to Ayurveda as a traditional framework",
      "Mindful routines and self-awareness",
      "Ethical boundaries and referral to qualified practitioners",
    ],
    interestValue: "Ayurveda & Wellbeing",
    note: "Format, fees, access duration and completion details: pending confirmation.",
  },
];
