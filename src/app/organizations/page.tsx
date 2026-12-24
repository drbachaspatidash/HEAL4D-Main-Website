import type { Metadata } from "next";
import { EnquiryTrigger } from "@/components/forms/EnquiryTrigger";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { OrganizationsSection } from "@/components/sections/OrganizationsSection";
import { PageHero } from "@/components/sections/PageHero";
import { Icon } from "@/components/ui/Icon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PARTNERSHIP_POSSIBILITIES } from "@/data/site";

export const metadata: Metadata = {
  title: "Organizational partnerships",
  description:
    "Explore proposed HEAL 4D organizational wellbeing, coach capability building and custom team training partnerships.",
  openGraph: {
    title: "Organizational partnerships | HEAL 4D",
    description:
      "Explore proposed HEAL 4D organizational wellbeing, coach capability building and custom team training partnerships.",
  },
};

export default function OrganizationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Organizational wellbeing"
        titlePrefix="Support people."
        titleAccent="Strengthen teams."
        description="Explore proposed learning and coaching capability-building solutions for employers, healthcare providers, wellness organizations and health-tech companies."
        actions={
          <EnquiryTrigger
            className="button"
            interest="Organizational partnership"
          >
            Discuss a partnership
          </EnquiryTrigger>
        }
      />

      <OrganizationsSection ctaHref="#partnership-possibilities" />

      <section className="section" id="partnership-possibilities">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Partnership possibilities</span>
              <h2>Areas where we can explore working together</h2>
            </div>
          </div>
          <div className="detail-grid">
            {PARTNERSHIP_POSSIBILITIES.map((item) => (
              <ScrollReveal
                key={item.title}
                as="article"
                className="detail-card"
              >
                <span className="round-icon" aria-hidden="true">
                  <Icon name={item.icon} />
                </span>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
