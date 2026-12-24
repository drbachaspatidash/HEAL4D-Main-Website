import { Icon } from "@/components/ui/Icon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { AUDIENCE_ITEMS } from "@/data/site";

interface AudienceSectionProps {
  id?: string;
  heading?: string;
  description?: string;
}

export function AudienceSection({
  id = "audience",
  heading = "A pathway for every starting point.",
  description = "Whether you're building on existing experience or exploring a new direction, discover where coaching skills may take you.",
}: AudienceSectionProps) {
  return (
    <section className="section" id={id}>
      <div className="wrap">
        <div className="section-head center">
          <div>
            <span className="eyebrow">Who it’s for</span>
            <h2>{heading}</h2>
            <p>{description}</p>
          </div>
        </div>
        <div className="audience-grid">
          {AUDIENCE_ITEMS.map((item) => (
            <ScrollReveal
              key={item.title}
              as="article"
              className="audience-card"
            >
              <span className="round-icon" aria-hidden="true">
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
