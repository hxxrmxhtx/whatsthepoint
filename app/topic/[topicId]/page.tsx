import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { allTopicContexts, COURSES, getTopicContext } from "@/data"
import { validateCurriculum } from "@/lib/validate"
import { TopicBox } from "@/components/topic/TopicBox"

export const dynamicParams = false

export function generateStaticParams() {
  // Build-time quality gate: fails `next build` if any Topic Box is shallow or has broken LaTeX.
  validateCurriculum(COURSES)
  return allTopicContexts().map((c) => ({ topicId: c.topic.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ topicId: string }> }): Promise<Metadata> {
  const { topicId } = await params
  const ctx = getTopicContext(topicId)
  return ctx ? { title: `${ctx.topic.title} (${ctx.course.code})`, description: ctx.topic.teaser } : {}
}

export default async function TopicPage({ params }: { params: Promise<{ topicId: string }> }) {
  const { topicId } = await params
  const ctx = getTopicContext(topicId)
  if (!ctx) notFound()
  return <TopicBox ctx={ctx} />
}
