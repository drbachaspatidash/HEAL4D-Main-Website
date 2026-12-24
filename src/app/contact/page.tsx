import type { Metadata } from "next";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FAQSection } from "@/components/sections/FAQSection";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "Contact & enquiries",
  description:
    "Enquire about HEAL 4D health and wellness coach training programs, short courses, workshops and organizational partnerships.",
  openGraph: {
    title: "Contact & enquiries | HEAL 4D",
    description:
      "Enquire about HEAL 4D health and wellness coach training programs, short courses, workshops and organizational partnerships.",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        titlePrefix="Let’s plan your"
        titleAccent="next step."
        description="Explore program options, course information and partnership enquiries. Official contact details, admission policies and program schedules will be added after client confirmation."
      />
      <EnquirySection />
      <FAQSection />
    </>
  );
}
