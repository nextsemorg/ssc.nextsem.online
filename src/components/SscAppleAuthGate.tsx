"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Moon, Sun } from "lucide-react";
import { signInWithGoogle } from "@/lib/firebase";
import { SSC_EXAMS_DETAIL, SSC_OVERVIEW } from "@/data/sscExamsDetail";
import {
  NextSemCodeIcon,
  NextSemExamIcon,
  NextSemLayersIcon,
  NextSemLogoIcon,
  NextSemNotesIcon,
  NextSemQuantsIcon,
} from "@/components/NextSemIcons";

const EXAM_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "ssc-cgl": NextSemExamIcon,
  "ssc-chsl": NextSemLayersIcon,
  "ssc-mts": NextSemQuantsIcon,
  "ssc-gd": NextSemExamIcon,
  "ssc-cpo": NextSemCodeIcon,
  "ssc-steno": NextSemNotesIcon,
};

export default function SscAppleAuthGate({
  redirectTo = "/quants/lesson-1-number-systems",
  title = "Master SSC Exams with NextSem",
  subtitle = "Start Lesson 1 of Quants & save your progress.",
}: {
  redirectTo?: string;
  title?: string;
  subtitle?: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLight, setIsLight] = useState(false);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await signInWithGoogle();
      if (res && "user" in res && res.user) {
        router.replace(redirectTo);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Google Sign-In cancelled or blocked.";
      setError(msg);
      setLoading(false);
    }
  };

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-hidden px-4 pt-3 pb-10 sm:pt-4 sm:pb-12 transition-colors duration-300 ${
        isLight
          ? "bg-gradient-to-b from-slate-50 via-amber-50/30 to-slate-100 text-slate-900"
          : "bg-gradient-to-b from-[#131b31] via-[#16203a] to-[#0f172a] text-slate-50"
      }`}
    >
      {/* Soft Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full opacity-35 blur-[130px]"
        style={{
          background: isLight
            ? "radial-gradient(circle, rgba(245,158,11,0.35) 0%, rgba(99,102,241,0.2) 50%, transparent 75%)"
            : "radial-gradient(circle, rgba(245,158,11,0.42) 0%, rgba(56,189,248,0.32) 50%, transparent 75%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto space-y-6 sm:space-y-7">
        {/* Clean Top Navigation Bar */}
        <header
          className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 backdrop-blur-xl ${
            isLight
              ? "bg-white/85 border-slate-200 shadow-sm"
              : "bg-slate-900/60 border-slate-700/70"
          }`}
        >
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className={isLight ? "text-amber-700" : "text-amber-400"}>
              <NextSemLogoIcon className="w-7 h-7" />
            </span>
            <span className="text-sm font-black tracking-tight">
              NextSem <span className={isLight ? "text-amber-700" : "text-amber-400"}>SSC</span>
            </span>
          </Link>

          <nav className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-bold order-3 sm:order-2 w-full sm:w-auto justify-center sm:justify-start pt-1 sm:pt-0 border-t sm:border-t-0 border-slate-700/40">
            <Link href="/cbt" className="hover:underline opacity-85 hover:opacity-100">
              CBT Mocks
            </Link>
            <Link href="/exams" className="hover:underline opacity-85 hover:opacity-100">
              SSC Exams
            </Link>
            <Link href="/pyqs" className="hover:underline opacity-85 hover:opacity-100">
              PYQ Archive
            </Link>
            <Link href="/timetable" className="hover:underline opacity-85 hover:opacity-100">
              Timetable
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setIsLight((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold cursor-pointer transition ${
              isLight
                ? "bg-slate-50 border-slate-300 text-slate-700 hover:border-amber-500"
                : "bg-slate-800/80 border-slate-600 text-slate-200 hover:border-amber-400"
            }`}
          >
            {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
            <span>{isLight ? "Dark" : "Light"}</span>
          </button>
        </header>

        {/* Frosted Glass Sign-In Hero Card */}
        <div
          className={`w-full max-w-2xl mx-auto rounded-[32px] border px-6 py-10 sm:px-12 sm:py-12 text-center shadow-2xl transition ${
            isLight
              ? "border-slate-200 bg-white/90 shadow-slate-300/50"
              : "border-white/15 bg-slate-800/55 backdrop-blur-2xl shadow-[0_24px_80px_-20px_rgba(245,158,11,0.25)]"
          }`}
        >
          <span
            className={`inline-block px-3.5 py-1 rounded-full border text-[11px] font-black uppercase tracking-widest mb-4 ${
              isLight
                ? "bg-amber-50 border-amber-300 text-amber-800"
                : "bg-amber-500/15 border-amber-400/40 text-amber-300"
            }`}
          >
            SSC CGL &bull; CHSL &bull; MTS &bull; GD &bull; CPO
          </span>

          <h1
            className={`text-3xl sm:text-5xl font-black tracking-tight leading-[1.08] ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            {title}
          </h1>

          <p
            className={`mt-3 text-base sm:text-lg font-medium tracking-tight ${
              isLight ? "text-slate-600" : "text-slate-200"
            }`}
          >
            {subtitle}{" "}
            <span className={isLight ? "text-amber-700 font-bold" : "text-amber-400 font-semibold"}>
              Quants • PYQs • OneNote.
            </span>
          </p>

          <div className="mt-8 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading}
              className={`group relative inline-flex items-center justify-center gap-4 min-h-[58px] px-8 sm:px-10 rounded-full font-bold text-lg tracking-tight transition-all duration-200 cursor-pointer disabled:opacity-60 ${
                isLight
                  ? "bg-slate-900 text-white hover:bg-slate-800 shadow-lg"
                  : "bg-white text-slate-950 shadow-[0_0_40px_rgba(255,255,255,0.22)] hover:shadow-[0_0_55px_rgba(245,158,11,0.45)] hover:scale-[1.02]"
              }`}
            >
              <svg viewBox="0 0 24 24" className="w-7 h-7 shrink-0" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                />
              </svg>
              <span>{loading ? "Signing in..." : "Sign in with Google"}</span>
            </button>

            {error && (
              <p className="text-sm text-rose-400 font-semibold max-w-md">{error}</p>
            )}
          </div>
        </div>

        {/* About SSC Visual Section */}
        <section
          className={`rounded-3xl border overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-xl ${
            isLight
              ? "border-slate-200 bg-white"
              : "border-slate-700/80 bg-slate-800/55"
          }`}
        >
          <div className="md:col-span-7 p-6 sm:p-8 space-y-4 flex flex-col justify-center">
            <div
              className={`text-xs font-black uppercase tracking-wider ${
                isLight ? "text-amber-700" : "text-amber-400"
              }`}
            >
              What is SSC?
            </div>
            <h2 className="text-2xl sm:text-3xl font-black">
              {SSC_OVERVIEW.title}
            </h2>
            <p className={`text-sm leading-relaxed ${isLight ? "text-slate-600" : "text-slate-200"}`}>
              {SSC_OVERVIEW.subtitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SSC_OVERVIEW.highlights.map((h) => (
                <div
                  key={h}
                  className={`flex items-center gap-2 text-xs font-semibold border rounded-xl px-3 py-2 ${
                    isLight
                      ? "text-slate-700 bg-slate-50 border-slate-200"
                      : "text-slate-100 bg-slate-900/55 border-slate-700"
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${isLight ? "text-amber-600" : "text-amber-400"}`}
                  />
                  <span>{h}</span>
                </div>
              ))}
            </div>
            <div>
              <Link
                href="/exams"
                className={`inline-flex items-center gap-1.5 text-xs font-black hover:underline ${
                  isLight ? "text-amber-700" : "text-amber-400"
                }`}
              >
                <span>Explore Complete SSC Exams Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
          <div
            className={`md:col-span-5 flex items-center justify-center p-4 ${
              isLight ? "bg-slate-900" : "bg-slate-900/60"
            }`}
          >
            <img
              src={SSC_OVERVIEW.image}
              alt={SSC_OVERVIEW.title}
              className="w-full h-auto max-h-[260px] object-contain rounded-xl"
            />
          </div>
        </section>

        {/* 6 Major SSC Exams Cards — Clean Professional Grid */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                Major Exams Conducted by SSC
              </h2>
              <p className={`text-xs sm:text-sm ${isLight ? "text-slate-600" : "text-slate-300"}`}>
                Select an exam to view eligibility, posts, age limit &amp; Tier I/II pattern.
              </p>
            </div>
            <Link
              href="/exams"
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-black transition ${
                isLight
                  ? "border-amber-600/40 bg-amber-50 text-amber-800 hover:bg-amber-100"
                  : "border-amber-400/40 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25"
              }`}
            >
              <span>View All Exams</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SSC_EXAMS_DETAIL.map((exam) => {
              const ExamIcon = EXAM_ICON_MAP[exam.slug] ?? NextSemExamIcon;
              return (
                <Link
                  key={exam.slug}
                  href={`/exams/${exam.slug}`}
                  className={`group cursor-pointer rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 shadow-md hover:shadow-2xl ${
                    isLight
                      ? "border-slate-200 bg-white hover:border-amber-500"
                      : "border-slate-700/80 bg-slate-800/60 hover:border-amber-400 hover:bg-slate-800/90"
                  }`}
                >
                  <div>
                    {/* Visual Banner with NextSem Icon & Illustration */}
                    <div className="relative h-36 w-full overflow-hidden bg-[#0b1224]">
                      <img
                        src={exam.image}
                        alt={exam.fullName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1224]/90 via-transparent to-transparent" />
                      <span
                        className="absolute top-3 right-3 text-[11px] font-bold px-2.5 py-0.5 rounded-full border backdrop-blur-md border-white/20 bg-slate-900/75 text-slate-100"
                      >
                        {exam.qualification.split("(")[0].trim()}
                      </span>
                      <div className="absolute bottom-2.5 left-3 flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-300 backdrop-blur-md">
                          <ExamIcon className="w-4 h-4" />
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-black tracking-wide bg-amber-500 text-slate-950 shadow">
                          {exam.shortName}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 pb-3 space-y-2">
                      <h3 className="text-base sm:text-lg font-black leading-snug group-hover:text-amber-400 transition-colors">
                        {exam.fullName}
                      </h3>
                      <p className={`text-xs leading-relaxed line-clamp-2 ${isLight ? "text-slate-600" : "text-slate-300"}`}>
                        {exam.tagline}
                      </p>
                      <div className={`text-[11px] font-semibold pt-1 ${isLight ? "text-slate-500" : "text-slate-400"}`}>
                        Age: {exam.ageLimit.split("(")[0].trim()} &bull; {exam.stages[0]}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2">
                    <div
                      className={`w-full px-3.5 py-2 rounded-xl border flex items-center justify-between text-xs font-black transition-colors ${
                        isLight
                          ? "border-amber-200 bg-amber-50/70 text-amber-800 group-hover:bg-amber-500 group-hover:text-slate-950 group-hover:border-amber-500"
                          : "border-slate-700 bg-slate-900/60 text-amber-400 group-hover:bg-amber-500 group-hover:text-slate-950 group-hover:border-amber-500"
                      }`}
                    >
                      <span>Syllabus &amp; Exam Pattern</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
