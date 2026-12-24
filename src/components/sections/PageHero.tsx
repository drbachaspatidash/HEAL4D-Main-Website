import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  actions?: ReactNode;
}

export function PageHero({
  eyebrow,
  titlePrefix,
  titleAccent,
  description,
  actions,
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="wrap page-hero-inner">
        <span className="eyebrow">{eyebrow}</span>
        <h1>
          {titlePrefix} <span className="accent">{titleAccent}</span>
        </h1>
        <p>{description}</p>
        {actions ? <div className="actions">{actions}</div> : null}
      </div>
    </section>
  );
}
