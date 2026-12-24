import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { AudienceSection } from "@/components/sections/AudienceSection";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { PageHero } from "@/components/sections/PageHero";

export const metadata: Metadata = {
  title: "About HEAL 4D",
  description:
    "Discover the HEAL 4D philosophy, people-centred coaching approach and who our proposed health and wellness education pathways serve.",
  openGraph: {
    title: "About HEAL 4D | HEAL 4D",
    description:
      "Discover the HEAL 4D philosophy, people-centred coaching approach and who our proposed health and wellness education pathways serve.",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About HEAL 4D"
        titlePrefix="A more human approach"
        titleAccent="to wellbeing."
        description="HEAL 4D is being developed as an education brand for people who want to build coaching skills and support healthier everyday habits."
      />
      <AboutSection ctaHref="#learning-with-purpose" />
      <AudienceSection
        id="learning-with-purpose"
        heading="Learning with purpose"
        description="Build on your existing knowledge or explore a new professional direction."
      />
      <EnquirySection />
    </>
  );
}
