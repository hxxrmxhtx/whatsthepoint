import type { Course, CourseId, SearchEntry, Topic, Unit } from "../types/curriculum"
import { mth1w } from "./courses/mth1w"
import { mpm2d } from "./courses/mpm2d"
import { mcr3u } from "./courses/mcr3u"
import { mhf4u } from "./courses/mhf4u"
import { mcv4u } from "./courses/mcv4u"
import { mdm4u } from "./courses/mdm4u"
import { general } from "./courses/general"

/** Courses in the exact navigation order. */
export const COURSES: Course[] = [mth1w, mpm2d, mcr3u, mhf4u, mcv4u, mdm4u, general]

export interface TopicContext {
  topic: Topic
  course: Course
  unit: Unit
  /** Previous / next topic inside the same unit (for teacher flow). */
  prev: Topic | null
  next: Topic | null
}

const topicIndex = new Map<string, TopicContext>()
for (const course of COURSES) {
  for (const unit of course.units) {
    unit.topics.forEach((topic, i) => {
      topicIndex.set(topic.id, {
        topic,
        course,
        unit,
        prev: unit.topics[i - 1] ?? null,
        next: unit.topics[i + 1] ?? null,
      })
    })
  }
}

export const getCourse = (id: string): Course | undefined => COURSES.find((c) => c.id === id)
export const getTopicContext = (id: string): TopicContext | undefined => topicIndex.get(id)
export const allTopicContexts = (): TopicContext[] => [...topicIndex.values()]

export const unitLabel = (u: Unit) => (u.number === null ? u.title : `Unit ${u.number}: ${u.title}`)

export const courseStats = (c: Course) => {
  const topics = c.units.flatMap((u) => u.topics)
  return {
    units: c.units.filter((u) => u.kind === "core").length,
    topics: topics.length,
    enriched: topics.filter((t) => t.level === "enriched").length,
    unitsWithTopics: c.units.filter((u) => u.topics.length > 0).length,
  }
}

export function buildSearchIndex(): SearchEntry[] {
  return allTopicContexts().map(({ topic, course, unit }) => ({
    id: topic.id,
    title: topic.title,
    teaser: topic.teaser,
    courseId: course.id as CourseId,
    courseCode: course.code,
    unitTitle: unit.title,
    unitLabel: unitLabel(unit),
    level: topic.level,
    tags: topic.tags,
    tryMode: topic.tryItOut.mode,
  }))
}
