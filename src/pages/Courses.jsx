import { CourseCard } from "../components/ui/course-card";
import { COURSES } from "../lib/constants";
import patternBg from "../assets/bg.png";

export default function Courses() {
  return (
    <>
      <div className="relative w-full bg-primary py-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url(${patternBg})`,
            backgroundSize: "300px",
          }}
        />
        <div className="container mx-auto relative z-10 px-4 md:px-6 text-center">
          <h1 className="text-4xl font-heading font-bold text-primary-foreground mb-4">
            Our Courses
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
            Comprehensive Islamic education programs designed for all ages and
            proficiency levels.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              description={course.description}
              duration={course.duration}
              type={course.type}
              target={course.target}
              image={undefined}
            />
          ))}
        </div>
      </div>
    </>
  );
}
