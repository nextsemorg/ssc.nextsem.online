import type { Metadata } from "next";
import PyqArchiveClient from "@/components/PyqArchiveClient";

export const metadata: Metadata = {
  title: "SSC Previous Year Question Papers (PDF Archive) | ssc.nextsem.online/pyqs",
  description:
    "Download & preview SSC CGL, CHSL, CPO, MTS & GD previous year question paper PDFs hosted directly on NextSem Google Drive.",
};

export default function PyqsPage() {
  return <PyqArchiveClient />;
}
