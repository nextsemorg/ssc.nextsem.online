import type { Metadata } from "next";
import SscCbtPortalClient from "@/components/SscCbtPortalClient";

export const metadata: Metadata = {
  title: "SSC CBT Mock Tests & PYQ Portal | NextSem SSC",
  description:
    "Free SSC CGL, CHSL, MTS, GD & CPO subject-wise and shift-wise CBT mock tests with real exam timer, question palette, and step-by-step solutions.",
};

export default function CbtPortalPage() {
  return <SscCbtPortalClient />;
}
