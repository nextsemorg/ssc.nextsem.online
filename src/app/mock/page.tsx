import type { Metadata } from "next";
import SscMockHubClient from "@/components/SscMockHubClient";

export const metadata: Metadata = {
  title: "SSC CBT Mock Tests — Choose Your Exam | NextSem SSC",
  description:
    "Choose your SSC exam (CGL, CHSL, MTS, GD, CPO, Stenographer) for free CBT mock tests with real exam timer and solutions.",
};

export default function MockPage() {
  return <SscMockHubClient />;
}
