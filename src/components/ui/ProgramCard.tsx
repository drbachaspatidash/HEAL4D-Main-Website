import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { ProgramItem } from "@/types/content";

interface ProgramCardProps {
  program: ProgramItem;
}

export function ProgramCard({ program }: ProgramCardProps) {
  return (
    <ScrollReveal
      as="article"
      className={program.featured ? "program-card featured" : "program-card"}
    >
      <span className="round-icon" aria-hidden="true">
        <Icon name={program.icon} />
      </span>
      <span className="program-level">{program.level}</span>
      <h3>{program.title}</h3>
      <p>{program.summary}</p>
      <Link className="text-link" href={program.href}>
        Explore program
      </Link>
    </ScrollReveal>
  );
}
