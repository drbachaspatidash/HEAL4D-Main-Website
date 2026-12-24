import Link from "next/link";
import { ProgramCard } from "@/components/ui/ProgramCard";
import { PROGRAMS } from "@/data/programs";

export function ProgramsSection() {
  return (
    <section className="section" id="programs">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Program pathways</span>
            <h2>Find the right path for your wellness career.</h2>
            <p>
              Start with foundations or explore advanced professional learning
              pathways.
            </p>
          </div>
          <Link className="text-link" href="/programs">
            View all programs
          </Link>
        </div>
        <div className="program-grid">
          {PROGRAMS.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </div>
    </section>
  );
}
