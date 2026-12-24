import type { Metadata } from "next";
import GovtPortalClient from "@/components/GovtPortalClient";

export const metadata: Metadata = {
  title: "SSC CHSL Quants (Quantitative Aptitude) | ssc.nextsem.online/chsl/quants",
  description:
    "Dedicated SSC CHSL Quantitative Aptitude subsection with Tier I & II chapter-wise topics, practice PDFs, and PYQs.",
  alternates: { canonical: "https://ssc.nextsem.online/chsl/quants" },
};

export default function ChslQuantsPage() {
  return (
    <GovtPortalClient
      initialCategory="All"
      initialSearch="Quantitative"
      pageTitle="SSC CHSL • Quants"
      pageSubtitle="ssc.nextsem.online/chsl/quants • Quantitative Aptitude Notes & Practice"
      isChslQuants
    />
  );
}
