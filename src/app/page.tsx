import type { Metadata } from "next";
import QuantsLessonClient from "@/components/QuantsLessonClient";

export const metadata: Metadata = {
  title: "SSC Quants Lesson 1: Number Systems | NextSem Academy",
  description:
    "Step-by-step SSC Quantitative Aptitude lessons with bilingual formula notes, XP-Pen worksheets & interactive practice.",
};

export default function HomePage() {
  return <QuantsLessonClient initialLessonId={1} />;
}
