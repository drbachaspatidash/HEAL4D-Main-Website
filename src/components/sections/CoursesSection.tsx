import Link from "next/link";
import { CourseCard } from "@/components/ui/CourseCard";
import { COURSES } from "@/data/courses";

export function CoursesSection() {
  return (
    <section id="courses" className="section soft">
      <div className="wrap">
        <div className="section-head">
          <div>
            <span className="eyebrow">Short courses</span>
            <h2>Keep learning, one skill at a time.</h2>
            <p>
              Explore focused educational topics in coaching, holistic wellbeing
              and traditional wellness.
            </p>
          </div>
          <Link className="text-link" href="/courses">
            View all courses
          </Link>
        </div>
        <div className="course-grid">
          {COURSES.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
