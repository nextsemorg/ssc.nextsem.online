"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, FileText, Layers, Smartphone } from "lucide-react";
import SscPageShell from "@/components/SscPageShell";
import { CBT_SUBJECT_TESTS } from "@/data/cbtTestsData";

const EXAM_TRACKS = [
  {
    badge: "CGL",
    exam: "SSC CGL",
    title: "SSC CGL Tier-I & Tier-II CBT Mocks",
    meta: "Tier-I: 100 Qs • 60 min • +2 / −0.50 | Tier-II: +3 / −1",
    href: "/test?subject=quants",
    pyqHref: "/pyqs",
  },
  {
    badge: "CHSL",
    exam: "SSC CHSL",
    title: "SSC CHSL (10+2) Subject & Shift PYQs",
    meta: "25 Qs per section • +2 / −0.50 • Tier-I & II Pattern",
    href: "/test?subject=reasoning",
    pyqHref: "/chsl/quants",
  },
  {
    badge: "MTS",
    exam: "SSC MTS",
    title: "SSC MTS Session I & II CBT Practice",
    meta: "90 Qs • 270 Marks • 90 min • Session I No Negative",
    href: "/test?subject=english",
    pyqHref: "/pyqs",
  },
  {
    badge: "GD",
    exam: "SSC GD",
    title: "SSC GD Constable Official PYQ Mocks",
    meta: "80 Qs • 160 Marks • 60 min • +2 / −0.25",
    href: "/test?subject=ga",
    pyqHref: "/pyqs",
  },
  {
    badge: "CPO",
    exam: "SSC CPO",
    title: "SSC CPO Sub-Inspector Paper-I CBT",
    meta: "200 Qs • 120 min • Delhi Police & CAPFs",
    href: "/test?subject=quants",
    pyqHref: "/pyqs",
  },
];

const SUBJECT_BADGE: Record<string, string> = {
  quants: "Σ",
  reasoning: "R",
  english: "E",
  ga: "GA",
};

export default function SscCbtPortalClient() {
  const [examFilter, setExamFilter] = useState<string>("All");
  const [installPrompt, setInstallPrompt] = useState<Event & { prompt: () => Promise<void> } | null>(null);
  const [installNote, setInstallNote] = useState<string | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as Event & { prompt: () => Promise<void> });
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallApp = async () => {
    if (installPrompt) {
      await installPrompt.prompt();
      setInstallPrompt(null);
      return;
    }
    setInstallNote("Android Chrome: ⋮ Menu → 'Install app' / 'Add to Home screen' dabakar standalone app install karein!");
  };

  const visibleTracks =
    examFilter === "All"
      ? EXAM_TRACKS
      : EXAM_TRACKS.filter((t) => t.exam === examFilter);

  return (
    <SscPageShell sectionLabel="CBT Mock Portal">
      <div className="space-y-8">
        {/* Hero */}
        <section
          className="rounded-3xl border p-6 sm:p-8 space-y-5"
          style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-black uppercase tracking-wider"
            style={{
              backgroundColor: "var(--g-accent-soft)",
              borderColor: "var(--g-accent)",
              color: "var(--g-accent)",
            }}
          >
            <span>SSC CGL &bull; CHSL &bull; MTS &bull; GD &bull; CPO &bull; 100% Free</span>
          </div>

          <div className="space-y-2 max-w-3xl">
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              Free SSC Previous Year Papers &amp;{" "}
              <span style={{ color: "var(--g-accent)" }}>Online CBT Mock Tests</span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: "var(--g-muted)" }}>
              Real exam timer, Question Palette, +2.00 / &minus;0.50 marking, aur turant 5&ndash;30s Quick Tricks &amp; Detailed Solutions — mobile phone aur desktop dono ke liye optimized.
            </p>
          </div>

          {/* Exam Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {["All", "SSC CGL", "SSC CHSL", "SSC MTS", "SSC GD", "SSC CPO"].map((ex) => {
              const active = examFilter === ex;
              return (
                <button
                  key={ex}
                  type="button"
                  onClick={() => setExamFilter(ex)}
                  className="px-3.5 py-1.5 rounded-full border text-xs font-black cursor-pointer transition"
                  style={{
                    backgroundColor: active ? "var(--g-accent)" : "var(--g-card-alt)",
                    borderColor: active ? "var(--g-accent)" : "var(--g-border)",
                    color: active ? "#0b0f17" : "var(--g-text)",
                  }}
                >
                  {ex === "All" ? "All SSC Exams" : ex}
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 1: Subject-Wise PYQ CBT Tests */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Subject-Wise PYQ CBT Tests
            </h2>
            <p className="text-xs sm:text-sm" style={{ color: "var(--g-muted)" }}>
              15-minute focused CBT practice with exact SSC PYQs &amp; instant solution review.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CBT_SUBJECT_TESTS.map((sub) => (
              <Link
                key={sub.id}
                href={`/test?subject=${sub.id}`}
                className="group rounded-2xl border p-5 flex flex-col justify-between gap-4 transition hover:-translate-y-0.5 shadow-sm hover:shadow-lg"
                style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black"
                      style={{ backgroundColor: "var(--g-accent-soft)", color: "var(--g-accent)" }}
                    >
                      {SUBJECT_BADGE[sub.id] || "Q"}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">
                      FREE
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-black leading-snug">{sub.title}</h3>
                    <p className="text-xs" style={{ color: "var(--g-muted)" }}>
                      {sub.questions.length} PYQs &bull; {sub.durationMinutes} min &bull; +{sub.posMarks}/&minus;{sub.negMarks}
                    </p>
                  </div>
                </div>

                <div
                  className="pt-3 border-t flex items-center justify-between text-xs font-black"
                  style={{ borderColor: "var(--g-border)", color: "var(--g-accent)" }}
                >
                  <span>Start CBT Test</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 2: Exam-Wise Mock & PYQ Tracks */}
        <section className="space-y-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Exam-Wise CBT &amp; Previous Year Papers
            </h2>
            <p className="text-xs sm:text-sm" style={{ color: "var(--g-muted)" }}>
              Practice CBT mocks or open shift-wise Google Drive PYQ PDFs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleTracks.map((t) => (
              <div
                key={t.title}
                className="rounded-2xl border p-5 flex flex-col justify-between gap-4"
                style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span
                      className="px-2.5 py-1 rounded-xl text-xs font-black shrink-0"
                      style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
                    >
                      {t.badge}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-base font-black">{t.title}</h3>
                      <p className="text-xs" style={{ color: "var(--g-muted)" }}>
                        {t.meta}
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/15 text-emerald-500 border border-emerald-500/30 shrink-0">
                    FREE
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t" style={{ borderColor: "var(--g-border)" }}>
                  <Link
                    href={t.href}
                    className="px-4 py-2 rounded-xl font-black text-xs inline-flex items-center gap-1.5"
                    style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>Start CBT Mock →</span>
                  </Link>
                  <Link
                    href={t.pyqHref}
                    className="px-4 py-2 rounded-xl border font-bold text-xs inline-flex items-center gap-1.5"
                    style={{ backgroundColor: "var(--g-card-alt)", borderColor: "var(--g-border)", color: "var(--g-text)" }}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>PYQ PDFs</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Mobile App Install Banner (PWA Standalone App) */}
        <section
          className="rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ backgroundColor: "var(--g-accent-soft)", borderColor: "var(--g-accent)" }}
        >
          <div className="flex items-start gap-3">
            <span
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
            >
              <Smartphone className="w-5 h-5" />
            </span>
            <div className="space-y-0.5">
              <div className="text-sm font-black">NextSem SSC Mobile App (Installable PWA)</div>
              <p className="text-xs" style={{ color: "var(--g-muted)" }}>
                Apne Android phone par bina Play Store wait kiye 1-tap standalone app install karein — full-screen CBT Mocks, Quants &amp; PYQs.
              </p>
              {installNote && (
                <p className="text-xs font-bold pt-1" style={{ color: "var(--g-accent)" }}>
                  {installNote}
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => void handleInstallApp()}
            className="min-h-[42px] px-5 rounded-xl font-black text-xs inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
          >
            <Smartphone className="w-4 h-4" />
            <span>Install App</span>
          </button>
        </section>

        {/* Quick Links Footer */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { href: "/quants/lesson-1-number-systems", title: "Quants Lessons (Units 1–8)", icon: <Layers className="w-4 h-4" /> },
            { href: "/chsl/quants", title: "Official CHSL Quants Syllabus", icon: <FileText className="w-4 h-4" /> },
            { href: "/dashboard", title: "Your Study Dashboard", icon: <CheckCircle2 className="w-4 h-4" /> },
          ].map((q) => (
            <Link
              key={q.href}
              href={q.href}
              className="p-4 rounded-2xl border flex items-center justify-between gap-2 text-xs font-black transition hover:opacity-90"
              style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
            >
              <span className="inline-flex items-center gap-2">
                <span style={{ color: "var(--g-accent)" }}>{q.icon}</span>
                <span>{q.title}</span>
              </span>
              <ArrowRight className="w-4 h-4" style={{ color: "var(--g-accent)" }} />
            </Link>
          ))}
        </section>
      </div>
    </SscPageShell>
  );
}
