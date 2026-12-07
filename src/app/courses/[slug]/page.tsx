import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { coursesData, getCourseBySlug } from "@/data/courses";
import { siteConfig } from "@/config/site";
import { CourseIcon } from "@/components/ui/CourseIcon";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ArrowLeft, CheckCircle2, Clock, Layers, Users } from "lucide-react";

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return coursesData.map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    return {
      title: "Course Not Found",
    };
  }

  return {
    title: `${course.title} (${course.duration})`,
    description: `${course.shortDescription} ${course.level} level AI training program at ${siteConfig.fullName}.`,
    alternates: {
      canonical: `/courses/${course.slug}`,
    },
  };
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.fullDescription,
    provider: {
      "@type": "EducationalOrganization",
      name: siteConfig.fullName,
      sameAs: siteConfig.url,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Courses",
        item: `${siteConfig.url}/courses`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: course.title,
        item: `${siteConfig.url}/courses/${course.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Course Hero Header */}
      <section className="border-b border-[#E2DDD3] bg-[#F8F6F1] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="font-mono text-xs text-[#77736C]">
              <Link href="/" className="hover:text-[#F26A38]">
                Home
              </Link>{" "}
              /{" "}
              <Link href="/courses" className="hover:text-[#F26A38]">
                Courses
              </Link>{" "}
              / <span className="text-[#191919]">{course.title}</span>
            </nav>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#191919] hover:text-[#F26A38]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All Courses
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F26A38]">
                <CourseIcon name={course.iconName} className="h-4 w-4" />
                <span>{course.category}</span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#191919] sm:text-5xl">
                {course.title}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#77736C] sm:text-lg">
                {course.fullDescription}
              </p>

              {/* Quick Meta Cards */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#77736C]">
                    <Clock className="h-3.5 w-3.5 text-[#F26A38]" aria-hidden="true" />
                    <span>Duration</span>
                  </div>
                  <p className="mt-1.5 font-display text-lg font-semibold text-[#191919]">
                    {course.duration}
                  </p>
                </div>

                <div className="rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#77736C]">
                    <Layers className="h-3.5 w-3.5 text-[#E6B85C]" aria-hidden="true" />
                    <span>Skill Level</span>
                  </div>
                  <p className="mt-1.5 font-display text-lg font-semibold text-[#191919]">
                    {course.level}
                  </p>
                </div>

                <div className="rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#77736C]">
                    <Users className="h-3.5 w-3.5 text-[#F26A38]" aria-hidden="true" />
                    <span>Format</span>
                  </div>
                  <p className="mt-1.5 font-display text-lg font-semibold text-[#191919]">
                    Online & Offline
                  </p>
                </div>
              </div>

              {/* Learning Outcomes */}
              <div className="mt-10">
                <h2 className="font-display text-2xl font-semibold text-[#191919]">
                  What You Will Learn
                </h2>
                <ul className="mt-4 space-y-3">
                  {course.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#191919]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F26A38]"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Curriculum Modules */}
              <div className="mt-10">
                <h2 className="font-display text-2xl font-semibold text-[#191919]">
                  Curriculum Outline
                </h2>
                <div className="mt-4 space-y-4">
                  {course.syllabus.map((mod) => (
                    <div
                      key={mod.week}
                      className="rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] p-5"
                    >
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F26A38]">
                        {mod.week}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-semibold text-[#191919]">
                        {mod.title}
                      </h3>
                      <ul className="mt-3 space-y-1.5 text-sm text-[#77736C]">
                        {mod.topics.map((topic) => (
                          <li key={topic} className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className="h-1 w-1 rounded-full bg-[#E6B85C]"
                            />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tools & Ideal For */}
              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="rounded-sm border border-[#E2DDD3] bg-[#EFECE5] p-5">
                  <h3 className="font-display text-base font-semibold text-[#191919]">
                    Tools & Technologies
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {course.toolsCovered.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-sm border border-[#E2DDD3] bg-[#FFFFFF] px-2.5 py-1 font-mono text-xs text-[#191919]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-sm border border-[#E2DDD3] bg-[#EFECE5] p-5">
                  <h3 className="font-display text-base font-semibold text-[#191919]">
                    Who Should Enroll
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-xs text-[#77736C]">
                    {course.idealFor.map((person) => (
                      <li key={person} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#F26A38]"
                        />
                        <span>{person}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right: Sticky Course Enquiry Form */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="mb-4">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#F26A38]">
                  Course Enquiry
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#191919]">
                  Enquire About {course.title}
                </h2>
                <p className="mt-1 text-xs text-[#77736C]">
                  Get upcoming batch dates, fee details, and a free counselling
                  call.
                </p>
              </div>
              <EnquiryForm defaultCourse={course.title} compact />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
