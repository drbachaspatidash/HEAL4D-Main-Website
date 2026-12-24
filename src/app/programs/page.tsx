import type { Metadata } from "next";
import { EnquiryTrigger } from "@/components/forms/EnquiryTrigger";
import { CareerSection } from "@/components/sections/CareerSection";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FAQSection } from "@/components/sections/FAQSection";
import { PageHero } from "@/components/sections/PageHero";
import { Icon } from "@/components/ui/Icon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PROGRAMS } from "@/data/programs";

export const metadata: Metadata = {
  title: "Coach training programs",
  description:
    "Explore HEAL 4D proposed health and wellness coach training pathways, from foundational training to national and global preparation.",
  openGraph: {
    title: "Coach training programs | HEAL 4D",
    description:
      "Explore HEAL 4D proposed health and wellness coach training pathways, from foundational training to national and global preparation.",
  },
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Health & wellness education"
        titlePrefix="Choose your next step in"
        titleAccent="coaching."
        description="Explore proposed learning pathways from foundational training to professional development. Final certifications, entry criteria and course schedules will be confirmed before enrolment."
        actions={
          <EnquiryTrigger className="button">
            Speak with an advisor
          </EnquiryTrigger>
        }
      />

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Program pathways</span>
              <h2>Explore our proposed curriculum</h2>
            </div>
          </div>
          <div className="detail-grid">
            {PROGRAMS.map((program) => (
              <ScrollReveal
                key={program.id}
                as="article"
                id={program.id}
                className="detail-card"
              >
                <span className="round-icon" aria-hidden="true">
                  <Icon name={program.icon} />
                </span>
                <h2>{program.title}</h2>
                <p>{program.summary}</p>
                <h3>Who should explore this pathway?</h3>
                <p>{program.audience}</p>
                <h3>Proposed learning topics</h3>
                <ul className="checklist">
                  {program.topics.map((topic) => (
                    <li key={topic}>
                      <span className="check" aria-hidden="true">
                        <Icon name="check" />
                      </span>
                      {topic}
                    </li>
                  ))}
                </ul>
                <div className="actions">
                  <EnquiryTrigger
                    className="button"
                    interest={program.interestValue}
                  >
                    Request program information
                  </EnquiryTrigger>
                </div>
                <p className="note">{program.note}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CareerSection ctaHref="#flagship" />
      <FAQSection />
      <EnquirySection />
    </>
  );
}
