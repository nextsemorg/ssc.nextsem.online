import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import { SSC_EXAMS_DETAIL, findSscExamBySlug } from "@/data/sscExamsDetail";

export function generateStaticParams() {
  return SSC_EXAMS_DETAIL.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exam = findSscExamBySlug(slug);
  if (!exam) return { title: "SSC Exam Details | NextSem Academy" };
  return {
    title: `${exam.shortName}: ${exam.fullName} | Complete Details — NextSem`,
    description: `${exam.fullName} eligibility, age limit, major posts, and Tier I/II exam pattern.`,
  };
}

export default async function SscExamDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exam = findSscExamBySlug(slug);
  if (!exam) notFound();

  return (
    <div className="min-h-screen bg-[#050816] text-slate-100 px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Top Nav */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-700 bg-slate-900/70 hover:border-amber-400 text-xs sm:text-sm font-bold"
            >
              <ArrowLeft className="w-4 h-4 text-amber-400" />
              <span>Home</span>
            </Link>
            <Link
              href="/exams"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-700 bg-slate-900/70 hover:border-amber-400 text-xs sm:text-sm font-bold"
            >
              <span>All SSC Exams</span>
            </Link>
          </div>
          <Link
            href="/quants/lesson-1-number-systems"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs sm:text-sm font-black"
          >
            <span>Start Quants Lesson 1</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Hero Banner + Image */}
        <section className="rounded-3xl border border-slate-800 bg-slate-900/60 overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-2xl">
          <div className="md:col-span-7 p-6 sm:p-8 space-y-4 flex flex-col justify-center">
            <span className="inline-flex items-center gap-2 w-fit px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>{exam.shortName} &bull; Fixed Guide</span>
            </span>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              {exam.fullName}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {exam.overview}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={exam.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-400/50 bg-amber-500/10 text-amber-300 text-xs font-bold"
              >
                <span>Official Portal (ssc.gov.in)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/hub"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-700 bg-slate-800/80 text-slate-200 text-xs font-bold"
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                <span>Browse PDFs &amp; PYQs</span>
              </Link>
            </div>
          </div>
          <div className="md:col-span-5 bg-slate-950/80 flex items-center justify-center p-3">
            <img
              src={exam.image}
              alt={exam.shortName}
              className="w-full h-auto max-h-[320px] object-contain rounded-2xl"
            />
          </div>
        </section>

        {/* Quick Facts Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-400">
              <GraduationCap className="w-4 h-4" />
              <span>Educational Qualification</span>
            </div>
            <p className="text-sm sm:text-base font-bold text-white">{exam.qualification}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-400">
              <Calendar className="w-4 h-4" />
              <span>Age Limit</span>
            </div>
            <p className="text-sm sm:text-base font-bold text-white">{exam.ageLimit}</p>
          </div>
        </section>

        {/* Major Posts & Selection Stages */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-400">
              <Briefcase className="w-4 h-4" />
              <span>Major Posts</span>
            </div>
            <ul className="space-y-2">
              {exam.majorPosts.map((post) => (
                <li key={post} className="flex items-start gap-2 text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{post}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-400">
              <Award className="w-4 h-4" />
              <span>Selection Stages</span>
            </div>
            <ol className="space-y-2">
              {exam.stages.map((st, idx) => (
                <li
                  key={st}
                  className="flex items-center gap-3 text-sm font-semibold text-slate-200 bg-slate-950/60 border border-slate-800 rounded-xl px-3.5 py-2.5"
                >
                  <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 text-xs font-black flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span>{st}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Exam Pattern */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-4">
          <h2 className="text-lg sm:text-xl font-black text-white">Exam Pattern</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exam.examPattern.map((pat) => (
              <div
                key={pat.tier}
                className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 space-y-1.5"
              >
                <div className="text-sm font-black text-amber-300">{pat.tier}</div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{pat.details}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
