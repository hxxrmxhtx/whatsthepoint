import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { COURSES, courseStats, getCourse } from "@/data"
import { CourseView, type CourseViewData } from "@/components/course/CourseView"

export const dynamicParams = false

export function generateStaticParams() {
  return COURSES.map((c) => ({ courseId: c.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ courseId: string }> }): Promise<Metadata> {
  const { courseId } = await params
  const c = getCourse(courseId)
  return c ? { title: `${c.code}: ${c.name}`, description: c.description } : {}
}

export default async function CoursePage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params
  const course = getCourse(courseId)
  if (!course) notFound()

  // Send only what the page needs to the client (not every topic's full content).
  const data: CourseViewData = {
    id: course.id,
    code: course.code,
    name: course.name,
    grade: course.grade,
    pathway: course.pathway,
    description: course.description,
    stats: courseStats(course),
    units: course.units.map((u) => {
      const covered = new Set(u.topics.flatMap((t) => t.covers))
      return {
        id: u.id,
        number: u.number,
        title: u.title,
        kind: u.kind,
        motivation: u.motivation,
        expectations: u.expectations.map((text, i) => ({ text, covered: covered.has(i) })),
        topics: u.topics.map((t) => ({
          id: t.id,
          title: t.title,
          teaser: t.teaser,
          level: t.level,
          tryMode: t.tryItOut.mode,
          courseId: course.id,
        })),
      }
    }),
  }
  return <CourseView course={data} />
}
