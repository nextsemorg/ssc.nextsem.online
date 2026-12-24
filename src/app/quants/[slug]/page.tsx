import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QuantsLessonClient from "@/components/QuantsLessonClient";
import { QUANTS_LESSONS, findQuantsLessonBySlug } from "@/data/quantsLessons";

export function generateStaticParams() {
  return QUANTS_LESSONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = findQuantsLessonBySlug(slug);
  if (!lesson) return { title: "SSC Quants Lesson | NextSem Academy" };
  return {
    title: `Quants Lesson ${lesson.id}: ${lesson.title} | NextSem Academy`,
    description: lesson.subtitle,
  };
}

export default async function QuantsLessonSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = findQuantsLessonBySlug(slug);
  if (!lesson) notFound();
  return <QuantsLessonClient initialLessonId={lesson.id} />;
}
