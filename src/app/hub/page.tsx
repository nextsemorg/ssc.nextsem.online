import type { Metadata } from "next";
import GovtPortalClient from "@/components/GovtPortalClient";

export const metadata: Metadata = {
  title: "SSC Exams PDFs Hub (ssc.nextsem.online) | NextSem Academy",
  description:
    "All SSC CGL, CHSL, MTS, GD, CPO & Steno Syllabus, PYQs, Formula Notes & Teaching Worksheets.",
};

export default function SscHubPage() {
  return <GovtPortalClient />;
}
