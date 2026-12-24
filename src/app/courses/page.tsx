import type { Metadata } from "next";
import { EnquiryTrigger } from "@/components/forms/EnquiryTrigger";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { PageHero } from "@/components/sections/PageHero";
import { Icon } from "@/components/ui/Icon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { COURSES } from "@/data/courses";

export const metadata: Metadata = {
  title: "Short courses",
  description:
    "Explore HEAL 4D short courses in wellness coaching essentials, integrative health and wellbeing, and Ayurveda & wellbeing.",
  openGraph: {
    title: "Short courses | HEAL 4D",
    description:
      "Explore HEAL 4D short courses in wellness coaching essentials, integrative health and wellbeing, and Ayurveda & wellbeing.",
  },
};

export default function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Focused wellness education"
        titlePrefix="Small steps."
        titleAccent="Meaningful learning."
        description="Build knowledge around wellness coaching and whole-person wellbeing through focused educational courses."
        actions={
          <a className="button" href="#course-list">
            Explore courses
          </a>
        }
      />

      <section className="section" id="course-list">
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">Short courses</span>
              <h2>Find the topic that interests you</h2>
            </div>
          </div>
          <div className="detail-grid">
            {COURSES.map((course) => (
              <ScrollReveal
                key={course.id}
                as="article"
                id={course.id}
                className="detail-card"
              >
                <span className="round-icon" aria-hidden="true">
                  <Icon name={course.icon} />
                </span>
                <h2>{course.title}</h2>
                <p>{course.summary}</p>
                <h3>Proposed learning topics</h3>
                <ul className="checklist">
                  {course.topics.map((topic) => (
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
                    interest={course.interestValue}
                  >
                    Request course information
                  </EnquiryTrigger>
                </div>
                <p className="note">{course.note}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
