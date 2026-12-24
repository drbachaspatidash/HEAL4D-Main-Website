import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ABOUT_CHECKLIST } from "@/data/site";

interface AboutSectionProps {
  ctaHref?: string;
}

export function AboutSection({ ctaHref = "/about" }: AboutSectionProps) {
  const isAnchor = ctaHref.startsWith("#");

  return (
    <section className="section soft" id="about">
      <ScrollReveal className="wrap split">
        <div className="split-photo">
          <Image
            src="/images/academy.webp"
            alt="Adult learners listening during a professional workshop"
            fill
            sizes="(max-width: 650px) calc(100vw - 28px), (max-width: 1100px) 48vw, 584px"
          />
        </div>
        <div className="split-copy">
          <span className="eyebrow">The HEAL 4D approach</span>
          <h2>
            Go beyond knowledge.{" "}
            <span className="accent">Learn how to empower.</span>
          </h2>
          <p>
            Great coaching begins with understanding the person, not just the
            goal. Our proposed learning experience combines health awareness,
            coaching practice and behaviour-change principles.
          </p>
          <ul className="checklist">
            {ABOUT_CHECKLIST.map((item) => (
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
              <a className="button secondary" href={ctaHref}>
                Get to know HEAL 4D
              </a>
            ) : (
              <Link className="button secondary" href={ctaHref}>
                Get to know HEAL 4D
              </Link>
            )}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
