import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SSC Exams Hub (ssc.nextsem.online) | Syllabus, Notifications & PYQs — NextSem Academy",
  description:
    "SSC CGL, CHSL, MTS, GD, CPO & Stenographer: Official Syllabus, Advertisements/Notifications, Previous Year Question Papers & Daily Timetable.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
