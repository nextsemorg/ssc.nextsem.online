import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Award, CheckCircle2, ExternalLink } from "lucide-react";
import { SSC_EXAMS_DETAIL, SSC_OVERVIEW } from "@/data/sscExamsDetail";

export const metadata: Metadata = {
  title: "About SSC & All Major Exams | NextSem SSC Hub",
  description:
    "Complete guide to Staff Selection Commission (SSC) India and its 6 major exams: CGL, CHSL, MTS, GD, CPO & Stenographer.",
};

export default function SscExamsIndexPage() {
  return (
    <div className="min-h-screen bg-[#050816] text-slate-100 px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Top Nav */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-700 bg-slate-900/70 hover:border-amber-400 text-xs sm:text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4 text-amber-400" />
            <span>Back to Home / Quants Lesson 1</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/quants/lesson-1-number-systems"
              className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs sm:text-sm font-black"
            >
              Start Quants Lesson 1
            </Link>
          </div>
        </div>

        {/* SSC Overview Hero */}
        <section className="rounded-3xl border border-slate-800 bg-slate-900/50 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl">
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <span className="inline-flex items-center gap-2 w-fit px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>Central Govt Recruitment</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              {SSC_OVERVIEW.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {SSC_OVERVIEW.subtitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
              {SSC_OVERVIEW.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-center gap-2 text-xs font-semibold text-slate-200 bg-slate-950/60 border border-slate-800 rounded-xl px-3 py-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <a
                href="https://ssc.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:underline"
              >
                <span>Official SSC Website (ssc.gov.in)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-6 bg-slate-950/80 flex items-center justify-center p-3">
            <img
              src={SSC_OVERVIEW.image}
              alt={SSC_OVERVIEW.title}
              className="w-full h-auto max-h-[360px] object-contain rounded-2xl"
            />
          </div>
        </section>

        {/* 6 Major SSC Exams Grid */}
        <section className="space-y-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Major Exams Conducted by SSC
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Click any exam below to open its dedicated fixed-URL guide with eligibility, posts &amp; exam pattern.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SSC_EXAMS_DETAIL.map((exam) => (
              <Link
                key={exam.slug}
                href={`/exams/${exam.slug}`}
                className="group rounded-2xl border border-slate-800 bg-slate-900/60 hover:border-amber-400/70 overflow-hidden flex flex-col justify-between transition shadow-lg"
              >
                <div>
                  <div className="aspect-video bg-slate-950 overflow-hidden">
                    <img
                      src={exam.image}
                      alt={exam.shortName}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-300"
                    />
                  </div>
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-black">
                        {exam.shortName}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400">
                        {exam.qualification.split("(")[0].trim()}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-white">{exam.fullName}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{exam.tagline}</p>
                  </div>
                </div>
                <div className="px-5 py-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-black text-amber-400">
                  <span>View Detailed Guide (/exams/{exam.slug})</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
