import Link from "next/link";
import { ResourceCard } from "@/components/ui/ResourceCard";
import { RESOURCES } from "@/data/resources";

export function ResourcesSection() {
  return (
    <section id="resources" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Knowledge centre</span>
            <h2>Explore the world of wellness coaching.</h2>
            <p>Practical reading and information about educational events.</p>
          </div>
          <Link className="text-link" href="/resources">
            Explore resources
          </Link>
        </div>
        <div className="resource-grid">
          {RESOURCES.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </div>
    </section>
  );
}
