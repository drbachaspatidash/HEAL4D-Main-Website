import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { ResourceItem } from "@/types/content";

interface ResourceCardProps {
  resource: ResourceItem;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <ScrollReveal as="article" className="resource-card">
      <span className="round-icon" aria-hidden="true">
        <Icon name={resource.icon} />
      </span>
      <h3>{resource.title}</h3>
      <p>{resource.summary}</p>
      <Link className="text-link" href={resource.href}>
        Read more
      </Link>
    </ScrollReveal>
  );
}
