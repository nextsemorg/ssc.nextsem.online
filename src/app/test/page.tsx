import React, { Suspense } from "react";
import type { Metadata } from "next";
import SscCbtTestClient from "@/components/SscCbtTestClient";

export const metadata: Metadata = {
  title: "SSC CHSL Subject-Wise PYQ CBT Test | NextSem SSC",
  description:
    "Practice SSC CHSL Tier-I & Tier-II subject-wise PYQs in a real CBT exam interface with timer, question palette, +2/-0.50 marking, and step-by-step solutions.",
};

export default function TestPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#060913] text-slate-300 text-sm font-bold">
          Loading SSC CBT Test Simulator...
        </div>
      }
    >
      <SscCbtTestClient />
    </Suspense>
  );
}
