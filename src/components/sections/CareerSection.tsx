import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CAREER_INDUSTRY_ITEMS, CAREER_PRACTICE_ITEMS } from "@/data/site";

interface CareerSectionProps {
  ctaHref?: string;
}

export function CareerSection({ ctaHref = "/programs" }: CareerSectionProps) {
  const isAnchor = ctaHref.startsWith("#");

  return (
    <section className="section" id="career">
      <ScrollReveal className="wrap career-shell">
        <div className="section-head">
          <div>
            <span className="eyebrow">Career possibilities</span>
            <h2>Take your coaching skills into the real world.</h2>
            <p>
              Explore ways wellness coaching capabilities may complement a
              meaningful career.
            </p>
          </div>
          {isAnchor ? (
            <a className="button light" href={ctaHref}>
              Explore training
            </a>
          ) : (
            <Link className="button light" href={ctaHref}>
              Explore training
            </Link>
          )}
        </div>
        <div className="career-grid">
          <article className="career-panel">
            <h3>Ways to practise</h3>
            <ul>
              {CAREER_PRACTICE_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="career-panel">
            <h3>Where your skills may fit</h3>
            <ul>
              {CAREER_INDUSTRY_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </ScrollReveal>
    </section>
  );
}
