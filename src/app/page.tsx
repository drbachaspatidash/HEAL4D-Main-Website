import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { AudienceSection } from "@/components/sections/AudienceSection";
import { CareerSection } from "@/components/sections/CareerSection";
import { CoursesSection } from "@/components/sections/CoursesSection";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FAQSection } from "@/components/sections/FAQSection";
import { Hero } from "@/components/sections/Hero";
import { OrganizationsSection } from "@/components/sections/OrganizationsSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { ResourcesSection } from "@/components/sections/ResourcesSection";

export const metadata: Metadata = {
  title: {
    absolute: "Health & Wellness Coach Education | HEAL 4D",
  },
  description:
    "Explore HEAL 4D health and wellness coaching education, learning pathways and organization training.",
  openGraph: {
    title: "Health & Wellness Coach Education | HEAL 4D",
    description:
      "Explore HEAL 4D health and wellness coaching education, learning pathways and organization training.",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProgramsSection />
      <AboutSection />
      <AudienceSection />
      <CareerSection />
      <CoursesSection />
      <OrganizationsSection />
      <ResourcesSection />
      <FAQSection />
      <EnquirySection />
    </>
  );
}
