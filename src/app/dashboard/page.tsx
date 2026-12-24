import type { Metadata } from "next";
import UserDashboardClient from "@/components/UserDashboardClient";

export const metadata: Metadata = {
  title: "Student Dashboard | NextSem SSC",
  description: "Track your SSC Quants lesson progress, marked PDFs, and personalized study theme.",
};

export default function DashboardPage() {
  return <UserDashboardClient />;
}
