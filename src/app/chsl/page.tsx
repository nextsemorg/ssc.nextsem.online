import type { Metadata } from "next";
import GovtPortalClient from "@/components/GovtPortalClient";

export const metadata: Metadata = {
  title: "SSC CHSL (10+2) Hub | Syllabus, Notifications & PYQs — NextSem Academy",
  description:
    "Dedicated SSC CHSL (10+2) LDC, JSA & DEO portal on ssc.nextsem.online/chsl with Tier I & II Syllabus, PYQs, Notes, and Daily Timetable.",
  alternates: { canonical: "https://ssc.nextsem.online/chsl" },
};

export default function ChslPage() {
  return (
    <GovtPortalClient
      initialCategory="SSC CHSL"
      pageTitle="SSC CHSL (10+2) Hub"
      pageSubtitle="ssc.nextsem.online/chsl • Dedicated Syllabus, PYQs & Notes"
      isDedicatedChsl
    />
  );
}
