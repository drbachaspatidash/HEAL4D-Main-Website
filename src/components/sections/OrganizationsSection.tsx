import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ORGANIZATION_CHECKLIST } from "@/data/site";

interface OrganizationsSectionProps {
  ctaHref?: string;
}

export function OrganizationsSection({
  ctaHref = "/organizations",
}: OrganizationsSectionProps) {
  const isAnchor = ctaHref.startsWith("#");

  return (
    <section id="organizations" className="section soft">
      <ScrollReveal className="wrap split reverse">
        <div className="split-photo">
          <Image
            src="/images/partner.webp"
            alt="Healthcare and business professionals in a team discussion"
            fill
            sizes="(max-width: 650px) calc(100vw - 28px), (max-width: 1100px) 48vw, 584px"
          />
        </div>
        <div className="split-copy">
          <span className="eyebrow">For organizations</span>
          <h2>
            Build a culture of <span className="accent">better wellbeing.</span>
          </h2>
          <p>
            Explore how coaching education can support your workforce,
            healthcare teams or wellness business through thoughtful,
            people-centred development.
          </p>
          <ul className="checklist">
            {ORGANIZATION_CHECKLIST.map((item) => (
              <li key={item}>
                <span className="check" aria-hidden="true">
                  <Icon name="check" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="actions">
            {isAnchor ? (
              <a className="button" href={ctaHref}>
                Explore partnerships
              </a>
            ) : (
              <Link className="button" href={ctaHref}>
                Explore partnerships
              </Link>
            )}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
