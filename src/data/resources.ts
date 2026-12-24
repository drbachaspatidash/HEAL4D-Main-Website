import type { ResourceItem } from "@/types/content";

export const RESOURCES: ResourceItem[] = [
  {
    id: "coaching",
    icon: "chat",
    title: "What does a wellness coach do?",
    summary:
      "Understand the role, boundaries and skills of a health and wellness coach.",
    href: "/resources#coaching",
    paragraphs: [
      "A wellness coach supports people in clarifying what matters to them, identifying realistic goals and building a personal plan for change. The focus is on listening, reflection, accountability and supporting clients’ own decisions.",
      "Coaching is distinct from diagnosis, therapy and treatment. A coach should recognize the boundaries of their training, refer clients to qualified healthcare professionals when appropriate and respect privacy.",
    ],
  },
  {
    id: "behaviour",
    icon: "target",
    title: "Understanding behaviour change",
    summary:
      "Explore practical ways to support purposeful, sustainable habit development.",
    href: "/resources#behaviour",
    paragraphs: [
      "Changing a routine is often more achievable when a person defines a specific, meaningful goal, notices obstacles and selects manageable actions. A coaching conversation can help turn vague intentions into a plan the client chooses.",
      "Reflection, follow-up and adapting to challenges are useful components of that process. Goals should be individually appropriate; a coach does not impose a single approach or promise a particular health outcome.",
    ],
  },
  {
    id: "events",
    icon: "calendar",
    title: "Workshops & learning events",
    summary:
      "Enquire about introductory sessions and upcoming learning opportunities.",
    href: "/resources#events",
    paragraphs: [
      "HEAL 4D plans to share information about educational sessions, workshops and learning opportunities as program details are confirmed. Dates, speakers, format and availability are not published yet.",
      "Request updates through the enquiry form.",
    ],
    ctaLabel: "Request event updates",
    ctaInterest: "Webinars & events",
  },
];
