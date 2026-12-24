"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { onAuthStateChanged, type User } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Coffee,
  LayoutGrid,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sun,
  XCircle,
} from "lucide-react";
import { auth, db } from "@/lib/firebase";
import { NextSemLogoIcon } from "@/components/NextSemIcons";
import MathText from "@/components/MathText";
import {
  CBT_SUBJECT_TESTS,
  type CbtSubjectId,
} from "@/data/cbtTestsData";
import {
  DEFAULT_THEME_PREFS,
  computeUserThemeStyles,
  type UserThemePrefs,
} from "@/lib/sscTheme";

type ScreenPhase = "instructions" | "test" | "result";
type ReviewFilter = "all" | "correct" | "wrong" | "skipped";

export default function SscCbtTestClient() {
  const searchParams = useSearchParams();
  const paramSubject = (searchParams.get("subject") || "quants").toLowerCase() as CbtSubjectId;

  const [subjectId, setSubjectId] = useState<CbtSubjectId>(
    CBT_SUBJECT_TESTS.some((s) => s.id === paramSubject) ? paramSubject : "quants"
  );
  const test = CBT_SUBJECT_TESTS.find((s) => s.id === subjectId) || CBT_SUBJECT_TESTS[0];

  const [user, setUser] = useState<User | null>(null);
  const [themePrefs, setThemePrefs] = useState<UserThemePrefs>(DEFAULT_THEME_PREFS);
  const [phase, setPhase] = useState<ScreenPhase>("instructions");

  // CBT Test State
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [visited, setVisited] = useState<Record<number, boolean>>({ 0: true });
  const [marked, setMarked] = useState<Record<number, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(test.durationMinutes * 60);
  const [paused, setPaused] = useState(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);
  const [themeDockOpen, setThemeDockOpen] = useState(false);
  const [savedMap, setSavedMap] = useState<Record<number, boolean>>({});
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");

  const updateThemeMode = (mode: "light" | "dark" | "coffee") => {
    setThemePrefs((prev) => {
      const next = { ...prev, mode };
      if (user?.email) {
        try {
          localStorage.setItem(`nextsem_ssc_theme_${user.email}`, JSON.stringify(next));
        } catch {}
      }
      return next;
    });
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (!u?.email) return;
      try {
        const tRaw = localStorage.getItem(`nextsem_ssc_theme_${u.email}`);
        if (tRaw) setThemePrefs({ ...DEFAULT_THEME_PREFS, ...JSON.parse(tRaw) });
        const snap = await getDoc(doc(db, "users_progress", u.uid));
        if (snap.exists()) {
          const data = snap.data() as { sscThemePrefs?: Partial<UserThemePrefs> };
          if (data.sscThemePrefs) setThemePrefs({ ...DEFAULT_THEME_PREFS, ...data.sscThemePrefs });
        }
      } catch {}
    });
    return () => unsub();
  }, []);

  // Countdown Timer
  useEffect(() => {
    if (phase !== "test" || paused) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setPhase("result");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, paused]);

  const startTest = (newSubject?: CbtSubjectId) => {
    const target = newSubject
      ? CBT_SUBJECT_TESTS.find((s) => s.id === newSubject) || test
      : test;
    if (newSubject) setSubjectId(newSubject);
    setQIdx(0);
    setAnswers({});
    setVisited({ 0: true });
    setMarked({});
    setSecondsLeft(target.durationMinutes * 60);
    setPaused(false);
    setReviewFilter("all");
    setPhase("test");
  };

  const goToQuestion = (idx: number) => {
    setQIdx(idx);
    setVisited((v) => ({ ...v, [idx]: true }));
  };

  const handleSaveAndNext = () => {
    if (qIdx < test.questions.length - 1) {
      goToQuestion(qIdx + 1);
    }
  };

  const handleMarkAndNext = () => {
    setMarked((m) => ({ ...m, [qIdx]: !m[qIdx] }));
    if (qIdx < test.questions.length - 1) {
      goToQuestion(qIdx + 1);
    }
  };

  const handleClear = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[qIdx];
      return next;
    });
  };

  const submitTest = () => {
    setPhase("result");
    const activeUid = auth.currentUser?.uid || user?.uid;
    if (activeUid) {
      let correct = 0;
      let wrong = 0;
      test.questions.forEach((q, i) => {
        if (answers[i] !== undefined) {
          if (answers[i] === q.answerIndex) correct++;
          else wrong++;
        }
      });
      const score = correct * test.posMarks - wrong * test.negMarks;
      void setDoc(
        doc(db, "users_progress", activeUid),
        {
          lastCbtAttempt: {
            subject: test.id,
            score,
            correct,
            wrong,
            total: test.questions.length,
            submittedAt: new Date().toISOString(),
          },
        },
        { merge: true }
      ).catch(() => {});
    }
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");
  const themeStyle = computeUserThemeStyles(themePrefs);

  // Result calculations
  let correctCount = 0;
  let wrongCount = 0;
  test.questions.forEach((q, i) => {
    if (answers[i] !== undefined) {
      if (answers[i] === q.answerIndex) correctCount++;
      else wrongCount++;
    }
  });
  const skippedCount = test.questions.length - correctCount - wrongCount;
  const totalScore = (correctCount * test.posMarks - wrongCount * test.negMarks).toFixed(2);
  const maxScore = (test.questions.length * test.posMarks).toFixed(2);
  const accuracy =
    correctCount + wrongCount > 0
      ? Math.round((correctCount / (correctCount + wrongCount)) * 100)
      : 0;

  return (
    <div
      style={{
        ...themeStyle,
        backgroundColor: "var(--g-bg)",
        color: "var(--g-text)",
      }}
      className="min-h-screen flex flex-col transition-colors duration-300"
    >
      {/* Top Bar */}
      <header
        className="px-4 sm:px-6 h-14 border-b flex items-center justify-between gap-3 sticky top-0 z-30 backdrop-blur-md"
        style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/" className="inline-flex items-center gap-2 shrink-0">
            <span style={{ color: "var(--g-accent)" }}>
              <NextSemLogoIcon className="w-7 h-7" />
            </span>
          </Link>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-black truncate">{test.examLabel}</div>
            <div className="text-[11px] truncate" style={{ color: "var(--g-muted)" }}>
              {test.title} &bull; {test.shiftLabel}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {phase === "test" ? (
            <>
              <button
                type="button"
                onClick={() => setMobilePaletteOpen((v) => !v)}
                className="lg:hidden px-2.5 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                style={{
                  backgroundColor: mobilePaletteOpen ? "var(--g-accent-soft)" : "var(--g-card-alt)",
                  borderColor: mobilePaletteOpen ? "var(--g-accent)" : "var(--g-border)",
                  color: mobilePaletteOpen ? "var(--g-accent)" : "var(--g-text)",
                }}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>{Object.keys(answers).length}/{test.questions.length}</span>
              </button>

              <div
                className="px-2.5 sm:px-3 py-1 rounded-xl border inline-flex items-center gap-1.5 font-mono text-xs sm:text-base font-black"
                style={{
                  backgroundColor: "var(--g-accent-soft)",
                  borderColor: "var(--g-accent)",
                  color: "var(--g-accent)",
                }}
              >
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>
                  {mm}:{ss}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                style={{
                  backgroundColor: "var(--g-card-alt)",
                  borderColor: "var(--g-border)",
                  color: "var(--g-text)",
                }}
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{paused ? "Resume" : "Pause"}</span>
              </button>

              <button
                type="button"
                onClick={submitTest}
                className="px-3 sm:px-3.5 py-1.5 rounded-xl text-xs font-black cursor-pointer"
                style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
              >
                Submit
              </button>
            </>
          ) : (
            <Link
              href="/quants/lesson-1-number-systems"
              className="px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 shrink-0"
              style={{ borderColor: "var(--g-border)", color: "var(--g-text)" }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to Lessons</span>
            </Link>
          )}
        </div>
      </header>

      {/* SCREEN 1: INSTRUCTIONS */}
      {phase === "instructions" && (
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6">
          {/* Subject Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            {CBT_SUBJECT_TESTS.map((s) => {
              const active = s.id === subjectId;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setSubjectId(s.id);
                    setSecondsLeft(s.durationMinutes * 60);
                  }}
                  className="px-3.5 py-2 rounded-xl border text-xs font-black cursor-pointer transition"
                  style={{
                    backgroundColor: active ? "var(--g-accent)" : "var(--g-card)",
                    borderColor: active ? "var(--g-accent)" : "var(--g-border)",
                    color: active ? "#0b0f17" : "var(--g-text)",
                  }}
                >
                  {s.title} ({s.questions.length} Qs)
                </button>
              );
            })}
          </div>

          <section
            className="rounded-3xl border p-6 sm:p-8 space-y-6 shadow-sm"
            style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
          >
            <div className="space-y-1">
              <div className="text-xs font-black uppercase tracking-wider" style={{ color: "var(--g-accent)" }}>
                General Instructions &bull; SSC CBT Simulator
              </div>
              <h1 className="text-2xl sm:text-3xl font-black">{test.title} — Subject PYQ Test</h1>
              <p className="text-xs sm:text-sm" style={{ color: "var(--g-muted)" }}>
                Read carefully before starting. Timer auto-submits when it reaches 00:00.
              </p>
            </div>

            {/* Marking Scheme */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl border border-emerald-500/40 bg-emerald-500/10">
                <div className="text-xs font-black text-emerald-500">Correct Answer</div>
                <div className="text-xl font-black mt-0.5">+{test.posMarks.toFixed(2)} Marks</div>
              </div>
              <div className="p-3.5 rounded-2xl border border-rose-500/40 bg-rose-500/10">
                <div className="text-xs font-black text-rose-500">Wrong Answer</div>
                <div className="text-xl font-black mt-0.5">&minus;{test.negMarks.toFixed(2)} Marks</div>
              </div>
              <div
                className="p-3.5 rounded-2xl border"
                style={{ backgroundColor: "var(--g-card-alt)", borderColor: "var(--g-border)" }}
              >
                <div className="text-xs font-black" style={{ color: "var(--g-muted)" }}>
                  Duration &amp; Questions
                </div>
                <div className="text-xl font-black mt-0.5">
                  {test.questions.length} Qs &bull; {test.durationMinutes} min
                </div>
              </div>
            </div>

            {/* Question Palette Legend */}
            <div className="space-y-2.5">
              <div className="text-xs font-black uppercase tracking-wider" style={{ color: "var(--g-muted)" }}>
                Question Palette Legend
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-semibold">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg border bg-white border-slate-300 shrink-0" />
                  <span>Not Visited</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-emerald-500 shrink-0" />
                  <span>Answered</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-amber-300 border border-amber-500 shrink-0" />
                  <span>Not Answered</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-indigo-500 shrink-0" />
                  <span>Marked for Review</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t" style={{ borderColor: "var(--g-border)" }}>
              <Link
                href="/chsl/quants"
                className="px-5 py-2.5 rounded-2xl border text-xs font-bold"
                style={{ borderColor: "var(--g-border)", color: "var(--g-muted)" }}
              >
                &larr; Go to Quants Hub
              </Link>
              <button
                type="button"
                onClick={() => startTest()}
                className="min-h-[48px] px-7 rounded-2xl font-black text-sm inline-flex items-center gap-2 cursor-pointer shadow-md"
                style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
              >
                <span>I am ready to begin</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </main>
      )}

      {/* SCREEN 2: LIVE CBT TEST */}
      {phase === "test" && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Active Question */}
          <section
            className="lg:col-span-8 rounded-3xl border p-5 sm:p-7 space-y-5 relative"
            style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
          >
            {paused && (
              <div className="absolute inset-0 z-20 rounded-3xl bg-black/75 backdrop-blur-sm flex flex-col items-center justify-center gap-3 text-white p-6 text-center">
                <div className="text-2xl font-black">Test Paused</div>
                <p className="text-sm text-slate-300">Timer ruka hua hai — resume karne ke liye niche click karein.</p>
                <button
                  type="button"
                  onClick={() => setPaused(false)}
                  className="px-6 py-2.5 rounded-2xl font-black text-sm cursor-pointer inline-flex items-center gap-2"
                  style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
                >
                  <Play className="w-4 h-4" />
                  <span>Resume Test</span>
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b" style={{ borderColor: "var(--g-border)" }}>
              <span className="text-xs font-black uppercase tracking-wider" style={{ color: "var(--g-accent)" }}>
                Question {qIdx + 1} of {test.questions.length}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold hidden sm:inline" style={{ color: "var(--g-muted)" }}>
                  {test.questions[qIdx].examMeta}
                </span>
                <button
                  type="button"
                  onClick={() => setSavedMap((s) => ({ ...s, [qIdx]: !s[qIdx] }))}
                  className="px-2.5 py-1 rounded-full border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  style={{
                    backgroundColor: savedMap[qIdx] ? "var(--g-accent-soft)" : "var(--g-card-alt)",
                    borderColor: savedMap[qIdx] ? "var(--g-accent)" : "var(--g-border)",
                    color: savedMap[qIdx] ? "var(--g-accent)" : "var(--g-muted)",
                  }}
                >
                  <Bookmark className="w-3 h-3" />
                  <span>{savedMap[qIdx] ? "Saved" : "Save"}</span>
                </button>
              </div>
            </div>

            <div className="text-base sm:text-lg font-bold leading-relaxed">
              <MathText text={test.questions[qIdx].q} />
            </div>

            <div className="space-y-2.5">
              {test.questions[qIdx].options.map((opt, oIdx) => {
                const selected = answers[qIdx] === oIdx;
                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => setAnswers((a) => ({ ...a, [qIdx]: oIdx }))}
                    className="w-full text-left p-3.5 rounded-2xl border flex items-center gap-3 cursor-pointer transition"
                    style={{
                      backgroundColor: selected ? "var(--g-accent-soft)" : "var(--g-card-alt)",
                      borderColor: selected ? "var(--g-accent)" : "var(--g-border)",
                    }}
                  >
                    <span
                      className="w-7 h-7 rounded-full border flex items-center justify-center text-xs font-black shrink-0"
                      style={{
                        backgroundColor: selected ? "var(--g-accent)" : "var(--g-card)",
                        borderColor: selected ? "var(--g-accent)" : "var(--g-border)",
                        color: selected ? "#0b0f17" : "var(--g-text)",
                      }}
                    >
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span className="text-sm sm:text-base font-semibold">
                      <MathText text={opt} />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom CBT Controls (Mobile-First Touch Targets) */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t" style={{ borderColor: "var(--g-border)" }}>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={qIdx === 0}
                  onClick={() => goToQuestion(Math.max(0, qIdx - 1))}
                  className="min-h-[40px] px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer disabled:opacity-40"
                  style={{ borderColor: "var(--g-border)", color: "var(--g-text)" }}
                >
                  &larr; Prev
                </button>
                <button
                  type="button"
                  onClick={handleMarkAndNext}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: marked[qIdx] ? "rgba(99,102,241,0.16)" : "var(--g-card-alt)",
                    borderColor: marked[qIdx] ? "#6366f1" : "var(--g-border)",
                    color: marked[qIdx] ? "#6366f1" : "var(--g-text)",
                  }}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{marked[qIdx] ? "Marked" : "Mark"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="min-h-[40px] px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer"
                  style={{ borderColor: "var(--g-border)", color: "var(--g-muted)" }}
                >
                  Clear
                </button>
              </div>

              <button
                type="button"
                onClick={handleSaveAndNext}
                className="min-h-[40px] px-5 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer"
                style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
              >
                <span>{qIdx < test.questions.length - 1 ? "Save & Next" : "Saved"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>

          {/* Right: Question Palette (Always visible on Desktop, Toggleable on Mobile) */}
          <aside
            className={`${
              mobilePaletteOpen ? "block" : "hidden lg:block"
            } lg:col-span-4 rounded-3xl border p-5 space-y-4`}
            style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
          >
            <div className="text-xs font-black uppercase tracking-wider" style={{ color: "var(--g-accent)" }}>
              Question Palette
            </div>
            <div className="grid grid-cols-5 gap-2">
              {test.questions.map((q, i) => {
                const isCurr = i === qIdx;
                const isAns = answers[i] !== undefined;
                const isMark = Boolean(marked[i]);
                const isVis = Boolean(visited[i]);

                let bg = "#ffffff";
                let fg = "#0f172a";
                let brd = "#cbd5e1";

                if (isMark) {
                  bg = "#6366f1";
                  fg = "#ffffff";
                  brd = "#6366f1";
                } else if (isAns) {
                  bg = "#22c55e";
                  fg = "#ffffff";
                  brd = "#22c55e";
                } else if (isVis) {
                  bg = "#fef08a";
                  fg = "#713f12";
                  brd = "#eab308";
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => goToQuestion(i)}
                    className={`h-10 rounded-xl border font-black text-xs cursor-pointer transition ${
                      isCurr ? "ring-2 ring-offset-2 ring-amber-500 scale-105" : ""
                    }`}
                    style={{ backgroundColor: bg, color: fg, borderColor: brd }}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={submitTest}
              className="w-full min-h-[44px] rounded-2xl font-black text-sm cursor-pointer"
              style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
            >
              Submit Test &amp; View Score
            </button>
          </aside>
        </main>
      )}

      {/* SCREEN 3: RESULT & SOLUTIONS */}
      {phase === "result" && (
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6">
          <section
            className="rounded-3xl border p-6 space-y-5"
            style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-black uppercase tracking-wider" style={{ color: "var(--g-accent)" }}>
                  Test Scorecard &bull; {test.title}
                </div>
                <h1 className="text-2xl sm:text-3xl font-black mt-0.5">
                  Score: {totalScore} / {maxScore}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => startTest()}
                className="px-4 py-2 rounded-xl border text-xs font-black inline-flex items-center gap-1.5 cursor-pointer"
                style={{ borderColor: "var(--g-accent)", color: "var(--g-accent)" }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Test</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl border border-emerald-500/40 bg-emerald-500/10">
                <div className="text-xs font-bold text-emerald-500">Correct</div>
                <div className="text-2xl font-black">{correctCount}</div>
              </div>
              <div className="p-3.5 rounded-2xl border border-rose-500/40 bg-rose-500/10">
                <div className="text-xs font-bold text-rose-500">Wrong</div>
                <div className="text-2xl font-black">{wrongCount}</div>
              </div>
              <div className="p-3.5 rounded-2xl border" style={{ backgroundColor: "var(--g-card-alt)", borderColor: "var(--g-border)" }}>
                <div className="text-xs font-bold" style={{ color: "var(--g-muted)" }}>Skipped</div>
                <div className="text-2xl font-black">{skippedCount}</div>
              </div>
              <div className="p-3.5 rounded-2xl border" style={{ backgroundColor: "var(--g-accent-soft)", borderColor: "var(--g-accent)" }}>
                <div className="text-xs font-bold" style={{ color: "var(--g-accent)" }}>Accuracy</div>
                <div className="text-2xl font-black">{accuracy}%</div>
              </div>
            </div>
          </section>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {(["all", "correct", "wrong", "skipped"] as ReviewFilter[]).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setReviewFilter(f)}
                className="px-3.5 py-1.5 rounded-full border text-xs font-black capitalize cursor-pointer"
                style={{
                  backgroundColor: reviewFilter === f ? "var(--g-accent)" : "var(--g-card)",
                  borderColor: reviewFilter === f ? "var(--g-accent)" : "var(--g-border)",
                  color: reviewFilter === f ? "#0b0f17" : "var(--g-text)",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Question Review List */}
          <div className="space-y-4">
            {test.questions.map((q, i) => {
              const userAns = answers[i];
              const isCorrect = userAns === q.answerIndex;
              const isSkipped = userAns === undefined;
              if (reviewFilter === "correct" && !isCorrect) return null;
              if (reviewFilter === "wrong" && (isSkipped || isCorrect)) return null;
              if (reviewFilter === "skipped" && !isSkipped) return null;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl border p-5 space-y-3"
                  style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-black" style={{ color: "var(--g-accent)" }}>
                      Q{i + 1} &bull; {q.examMeta}
                    </span>
                    <span
                      className={`text-xs font-black inline-flex items-center gap-1 ${
                        isSkipped
                          ? "text-slate-400"
                          : isCorrect
                          ? "text-emerald-500"
                          : "text-rose-500"
                      }`}
                    >
                      {isSkipped ? (
                        "Unattempted (0)"
                      ) : isCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Correct (+{test.posMarks})</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Wrong (&minus;{test.negMarks})</span>
                        </>
                      )}
                    </span>
                  </div>

                  <div className="text-sm sm:text-base font-bold">
                    <MathText text={q.q} />
                  </div>

                  <div className="text-xs space-y-1">
                    <div>
                      <strong>Correct Answer:</strong>{" "}
                      <span className="text-emerald-500 font-bold">
                        {String.fromCharCode(65 + q.answerIndex)}. <MathText text={q.options[q.answerIndex]} />
                      </span>
                    </div>
                    {!isSkipped && !isCorrect && (
                      <div>
                        <strong>Your Answer:</strong>{" "}
                        <span className="text-rose-500 font-bold">
                          {String.fromCharCode(65 + userAns)}. <MathText text={q.options[userAns]} />
                        </span>
                      </div>
                    )}
                  </div>

                  <div
                    className="p-3.5 rounded-xl border text-xs sm:text-sm space-y-1.5"
                    style={{ backgroundColor: "var(--g-card-alt)", borderColor: "var(--g-border)" }}
                  >
                    <div>
                      <strong style={{ color: "var(--g-accent)" }}>5–30s Trick:</strong>{" "}
                      <MathText text={q.quickTrick} />
                    </div>
                    <div>
                      <strong>Detailed Solution:</strong> <MathText text={q.detailedAnswer} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      )}

      {/* 1-Tap Circular Floating Theme Toggle (Middle-Right Edge, Mobile-First) */}
      <button
        type="button"
        onClick={() => updateThemeMode(themePrefs.mode === "light" ? "dark" : "light")}
        aria-label={themePrefs.mode === "light" ? "Switch to Dark theme" : "Switch to Light theme"}
        title={themePrefs.mode === "light" ? "Switch to Dark theme" : "Switch to Light theme"}
        className="fixed right-3 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full border-2 shadow-xl flex items-center justify-center cursor-pointer transition-transform hover:scale-110"
        style={{
          backgroundColor: themePrefs.mode === "light" ? "#0f172a" : "#ffffff",
          borderColor: "var(--g-accent)",
          color: "var(--g-accent)",
        }}
      >
        {themePrefs.mode === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
      </button>
    </div>
  );
}
