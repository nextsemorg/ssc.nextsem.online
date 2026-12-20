import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Govt Exams Hub | Syllabus, Advertisements & PYQs — NextSem Academy",
  description:
    "Centralized repository for Government Job Exams (UPSC, SSC, IBPS, Railway, UPPSC, CTET): Official Syllabus, Notifications/Advertisements, and Previous Year Question Papers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
