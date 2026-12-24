import type { Metadata } from "next";
import { EnquiryTrigger } from "@/components/forms/EnquiryTrigger";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FAQSection } from "@/components/sections/FAQSection";
import { PageHero } from "@/components/sections/PageHero";
import { Icon } from "@/components/ui/Icon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { RESOURCES } from "@/data/resources";

export const metadata: Metadata = {
  title: "Resources & events",
  description:
    "Read introductory guides on health and wellness coaching, behaviour change, and enquire about upcoming HEAL 4D workshops and learning events.",
  openGraph: {
    title: "Resources & events | HEAL 4D",
    description:
      "Read introductory guides on health and wellness coaching, behaviour change, and enquire about upcoming HEAL 4D workshops and learning events.",
  },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Knowledge centre"
        titlePrefix="Keep exploring"
        titleAccent="wellness coaching."
        description="Find introductory educational reading and request information about upcoming learning events."
      />

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Learning resources</span>
              <h2>Start with the essentials</h2>
            </div>
          </div>
          <div className="resource-grid">
            {RESOURCES.map((resource) => (
              <ScrollReveal
                key={resource.id}
                as="article"
                id={resource.id}
                className="resource-article"
              >
                <span className="round-icon" aria-hidden="true">
                  <Icon name={resource.icon} />
                </span>
                <h2>{resource.title}</h2>
                {resource.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {resource.ctaLabel ? (
                  <div className="actions">
                    <EnquiryTrigger
                      className="button secondary"
                      interest={resource.ctaInterest}
                    >
                      {resource.ctaLabel}
                    </EnquiryTrigger>
                  </div>
                ) : null}
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <FAQSection />
      <EnquirySection />
    </>
  );
}
