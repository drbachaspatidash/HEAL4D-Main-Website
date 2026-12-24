import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { CourseItem } from "@/types/content";

interface CourseCardProps {
  course: CourseItem;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <ScrollReveal as="article" className="course-card">
      <div className="course-visual">
        <span className="round-icon" aria-hidden="true">
          <Icon name={course.icon} />
        </span>
      </div>
      <div className="course-body">
        <span className="program-level">{course.level}</span>
        <h3>{course.title}</h3>
        <p>{course.summary}</p>
        <Link className="text-link" href={course.href}>
          Explore course
        </Link>
      </div>
    </ScrollReveal>
  );
}
