"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, Lock } from "lucide-react";
import SscPageShell from "@/components/SscPageShell";
import {
  NextSemCodeIcon,
  NextSemExamIcon,
  NextSemLayersIcon,
  NextSemNotesIcon,
  NextSemQuantsIcon,
} from "@/components/NextSemIcons";

interface MockExamCard {
  id: string;
  title: string;
  subtitle: string;
  pill: string;
  ready: boolean;
  href: string;
  icon: React.ReactNode;
}

const MOCK_EXAMS: MockExamCard[] = [
  {
    id: "cgl-t1",
    title: "SSC CGL Tier I",
    subtitle: "Quants, Reasoning, English & GA • +2 / −0.50",
    pill: "Live • Free CBT",
    ready: true,
    href: "/test?subject=quants",
    icon: <NextSemExamIcon className="w-6 h-6" />,
  },
  {
    id: "chsl-t1",
    title: "SSC CHSL Tier I",
    subtitle: "10+2 Subject-Wise PYQ CBT • +2 / −0.50",
    pill: "Live • Free CBT",
    ready: true,
    href: "/test?subject=reasoning",
    icon: <NextSemLayersIcon className="w-6 h-6" />,
  },
  {
    id: "cgl-t2",
    title: "SSC CGL Tier II",
    subtitle: "Paper I (Maths, Reasoning, English, GA, Computer)",
    pill: "Incomplete Work",
    ready: false,
    href: "#",
    icon: <NextSemQuantsIcon className="w-6 h-6" />,
  },
  {
    id: "chsl-t2",
    title: "SSC CHSL Tier II",
    subtitle: "Session I & II • +3 / −1 Marking + Typing",
    pill: "Incomplete Work",
    ready: false,
    href: "#",
    icon: <NextSemNotesIcon className="w-6 h-6" />,
  },
  {
    id: "mts",
    title: "SSC MTS",
    subtitle: "Session I + Session II • 90 Qs • 90 min",
    pill: "Incomplete Work",
    ready: false,
    href: "#",
    icon: <NextSemQuantsIcon className="w-6 h-6" />,
  },
  {
    id: "gd",
    title: "SSC GD Constable",
    subtitle: "CAPFs, SSF & Assam Rifles • 80 Qs • 60 min",
    pill: "Incomplete Work",
    ready: false,
    href: "#",
    icon: <NextSemExamIcon className="w-6 h-6" />,
  },
  {
    id: "cpo",
    title: "SSC CPO (SI)",
    subtitle: "Delhi Police & CAPFs • Paper I (200 Qs)",
    pill: "Incomplete Work",
    ready: false,
    href: "#",
    icon: <NextSemCodeIcon className="w-6 h-6" />,
  },
  {
    id: "steno",
    title: "SSC Stenographer",
    subtitle: "Grade C & D • Reasoning, GA & English",
    pill: "Incomplete Work",
    ready: false,
    href: "#",
    icon: <NextSemNotesIcon className="w-6 h-6" />,
  },
];

export default function SscMockHubClient() {
  return (
    <SscPageShell sectionLabel="Mock Tests">
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-2 pt-1">
          <span
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border text-[11px] font-black uppercase tracking-widest"
            style={{
              backgroundColor: "var(--g-accent-soft)",
              borderColor: "var(--g-accent)",
              color: "var(--g-accent)",
            }}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Choose Your Exam</span>
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
            SSC CBT Mock Tests
          </h1>
          <p className="text-xs sm:text-sm max-w-xl mx-auto" style={{ color: "var(--g-muted)" }}>
            Real exam timer, Question Palette &amp; instant solutions. Jahan abhi full mock set pending hai wahan <strong>Incomplete Work</strong> clearly mark kiya gaya hai.
          </p>
        </div>

        {/* Exam Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOCK_EXAMS.map((exam) =>
            exam.ready ? (
              <Link
                key={exam.id}
                href={exam.href}
                className="group rounded-3xl border p-6 flex flex-col items-center text-center justify-between gap-4 transition-all duration-200 hover:-translate-y-1 shadow-sm hover:shadow-xl cursor-pointer"
                style={{
                  backgroundColor: "var(--g-card)",
                  borderColor: "var(--g-accent)",
                }}
              >
                <div className="space-y-3 flex flex-col items-center">
                  <span
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{
                      backgroundColor: "var(--g-accent-soft)",
                      color: "var(--g-accent)",
                    }}
                  >
                    {exam.icon}
                  </span>
                  <div className="space-y-1">
                    <h2 className="text-lg font-black">{exam.title}</h2>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--g-muted)" }}>
                      {exam.subtitle}
                    </p>
                  </div>
                </div>

                <div className="w-full space-y-2">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black"
                    style={{
                      backgroundColor: "var(--g-accent-soft)",
                      color: "var(--g-accent)",
                    }}
                  >
                    {exam.pill}
                  </span>
                  <div
                    className="w-full py-2 rounded-xl font-black text-xs inline-flex items-center justify-center gap-1.5"
                    style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
                  >
                    <span>Start Free Mock</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ) : (
              <div
                key={exam.id}
                aria-disabled="true"
                className="rounded-3xl border p-6 flex flex-col items-center text-center justify-between gap-4 opacity-55 grayscale cursor-not-allowed select-none"
                style={{
                  backgroundColor: "var(--g-card-alt)",
                  borderColor: "var(--g-border)",
                }}
              >
                <div className="space-y-3 flex flex-col items-center">
                  <span
                    className="w-12 h-12 rounded-2xl flex items-center justify-center border"
                    style={{
                      backgroundColor: "var(--g-card)",
                      borderColor: "var(--g-border)",
                      color: "var(--g-muted)",
                    }}
                  >
                    {exam.icon}
                  </span>
                  <div className="space-y-1">
                    <h2 className="text-lg font-black">{exam.title}</h2>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--g-muted)" }}>
                      {exam.subtitle}
                    </p>
                  </div>
                </div>

                <span
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-[11px] font-black"
                  style={{
                    backgroundColor: "var(--g-card)",
                    borderColor: "var(--g-border)",
                    color: "var(--g-muted)",
                  }}
                >
                  <Lock className="w-3 h-3" />
                  <span>{exam.pill}</span>
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </SscPageShell>
  );
}
