"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getRedirectResult, onAuthStateChanged, signOut, type User } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  Coffee,
  ExternalLink,
  Eye,
  FileText,
  Layers,
  LogOut,
  Moon,
  Palette,
  Sun,
  X,
} from "lucide-react";
import { auth, db } from "@/lib/firebase";
import SscAppleAuthGate from "@/components/SscAppleAuthGate";
import LessonFocusToggle from "@/components/LessonFocusToggle";
import MathText from "@/components/MathText";
import FirstTimeOnboardingModal from "@/components/FirstTimeOnboardingModal";
import {
  NextSemLayersIcon,
  NextSemNotesIcon,
  NextSemQuantsIcon,
} from "@/components/NextSemIcons";
import {
  QUANTS_LESSONS,
  getQuantsLessonSlug,
  type QuantsPdfLink,
} from "@/data/quantsLessons";

import {
  ACCENT_PRESETS,
  DEFAULT_THEME_PREFS,
  computeUserThemeStyles,
  resolveAccentHex,
  type ThemeMode,
  type UserThemePrefs,
} from "@/lib/sscTheme";

const ADMIN_EMAILS = new Set([
  "ssc.nextsem@gmail.com",
  "nextsem.ssc@gmail.com",
  "nextsem.academy@gmail.com",
]);

function computeThemeStyles(mode: ThemeMode, darkness: number): React.CSSProperties {
  const d = Math.max(0, Math.min(100, darkness)) / 100;
  if (mode === "light") {
    const bgL = Math.round(99 - d * 19);
    const cardL = Math.round(100 - d * 14);
    const altL = Math.round(96 - d * 19);
    const borderL = Math.round(86 - d * 18);
    return {
      ["--g-bg" as string]: `hsl(214, 28%, ${bgL}%)`,
      ["--g-card" as string]: `hsl(214, 25%, ${cardL}%)`,
      ["--g-card-alt" as string]: `hsl(214, 24%, ${altL}%)`,
      ["--g-border" as string]: `hsl(214, 22%, ${borderL}%)`,
      ["--g-text" as string]: "#0f172a",
      ["--g-muted" as string]: "#334155",
      ["--g-accent" as string]: "#b45309",
      ["--g-accent-soft" as string]: "rgba(180, 83, 9, 0.12)",
    };
  }
  if (mode === "coffee") {
    const bgL = Math.round(18 - d * 13);
    const cardL = Math.round(23 - d * 14);
    const altL = Math.round(20 - d * 13);
    return {
      ["--g-bg" as string]: `hsl(24, 34%, ${Math.max(4, bgL)}%)`,
      ["--g-card" as string]: `hsl(24, 32%, ${Math.max(6, cardL)}%)`,
      ["--g-card-alt" as string]: `hsl(24, 32%, ${Math.max(5, altL)}%)`,
      ["--g-border" as string]: "#3b2c22",
      ["--g-text" as string]: "#f3e7d9",
      ["--g-muted" as string]: "#c4af99",
      ["--g-accent" as string]: "#e09f5a",
      ["--g-accent-soft" as string]: "rgba(224, 159, 90, 0.15)",
    };
  }
  const bgL = Math.round(12 - d * 10);
  const cardL = Math.round(17 - d * 11);
  const altL = Math.round(14 - d * 10);
  return {
    ["--g-bg" as string]: `hsl(228, 46%, ${Math.max(2, bgL)}%)`,
    ["--g-card" as string]: `hsl(228, 38%, ${Math.max(4, cardL)}%)`,
    ["--g-card-alt" as string]: `hsl(228, 42%, ${Math.max(3, altL)}%)`,
    ["--g-border" as string]: "#1e293b",
    ["--g-text" as string]: "#f8fafc",
    ["--g-muted" as string]: "#94a3b8",
    ["--g-accent" as string]: "#f59e0b",
    ["--g-accent-soft" as string]: "rgba(245, 158, 11, 0.15)",
  };
}

function getPdfPreviewUrl(url: string): string {
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (driveMatch) return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
  return url;
}

function isPreviewablePdf(url: string): boolean {
  return /drive\.google\.com\/file\/d\/|\.pdf(\?|$)/i.test(url);
}

export default function QuantsLessonClient({
  initialLessonId,
}: {
  initialLessonId?: number;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [lessonNo, setLessonNo] = useState<number>(initialLessonId || 1);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [pyqOpenMap, setPyqOpenMap] = useState<Record<string, boolean>>({});
  const [pyqModeMap, setPyqModeMap] = useState<Record<string, "trick" | "detail">>({});
  const [previewPdf, setPreviewPdf] = useState<QuantsPdfLink | null>(null);
  const [activeSectionId, setActiveSectionId] = useState<string>("topic-1");
  const [showOnboarding, setShowOnboarding] = useState(false);

  const [themePrefs, setThemePrefs] = useState<UserThemePrefs>(DEFAULT_THEME_PREFS);
  const theme = themePrefs.mode;
  const darkness = themePrefs.darkness;

  const updateThemePrefs = (patch: Partial<UserThemePrefs>) => {
    setThemePrefs((prev) => {
      const next = { ...prev, ...patch };
      if (user?.email) {
        try {
          localStorage.setItem(`nextsem_ssc_theme_${user.email}`, JSON.stringify(next));
        } catch {}
      }
      const activeUid = auth.currentUser?.uid || user?.uid;
      if (activeUid) {
        void setDoc(
          doc(db, "users_progress", activeUid),
          {
            sscThemePrefs: next,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        ).catch(() => {});
      }
      return next;
    });
  };

  const openPdfModal = (pdf: QuantsPdfLink) => {
    setPreviewPdf(pdf);
    if (typeof window !== "undefined") {
      window.history.pushState({ nextsemPdfModal: true }, "");
    }
  };

  const closePdfModal = () => {
    setPreviewPdf(null);
    if (
      typeof window !== "undefined" &&
      (window.history.state as { nextsemPdfModal?: boolean } | null)?.nextsemPdfModal
    ) {
      window.history.back();
    }
  };

  useEffect(() => {
    const onPopState = () => {
      setPreviewPdf(null);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const targetPath = `/quants/${getQuantsLessonSlug(lessonNo)}`;
      if (window.location.pathname !== targetPath) {
        window.history.replaceState(null, "", targetPath);
      }
    }
  }, [lessonNo]);

  useEffect(() => {
    void getRedirectResult(auth).catch(() => {});
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setAuthReady(true);
      if (u?.email) {
        let doneList: number[] = [];
        let alreadyOnboarded = false;
        try {
          alreadyOnboarded = localStorage.getItem(`nextsem_ssc_onboarded_${u.email}`) === "1";
          const tRaw = localStorage.getItem(`nextsem_ssc_theme_${u.email}`);
          if (tRaw) {
            setThemePrefs({ ...DEFAULT_THEME_PREFS, ...JSON.parse(tRaw) });
          }
          const raw = localStorage.getItem(`nextsem_ssc_quants_completed_${u.email}`);
          if (raw) {
            doneList = JSON.parse(raw);
            setCompletedLessons(doneList);
          }
        } catch {}
        try {
          const snap = await getDoc(doc(db, "users_progress", u.uid));
          if (snap.exists()) {
            const data = snap.data() as {
              sscQuantsCompleted?: number[];
              sscThemePrefs?: Partial<UserThemePrefs>;
              sscOnboarded?: boolean;
            };
            if (data.sscOnboarded) {
              alreadyOnboarded = true;
              try {
                localStorage.setItem(`nextsem_ssc_onboarded_${u.email}`, "1");
              } catch {}
            }
            if (data.sscThemePrefs) {
              const merged = { ...DEFAULT_THEME_PREFS, ...data.sscThemePrefs };
              setThemePrefs(merged);
              try {
                localStorage.setItem(`nextsem_ssc_theme_${u.email}`, JSON.stringify(merged));
              } catch {}
            }
            if (Array.isArray(data.sscQuantsCompleted)) {
              doneList = data.sscQuantsCompleted;
              setCompletedLessons(doneList);
              try {
                localStorage.setItem(
                  `nextsem_ssc_quants_completed_${u.email}`,
                  JSON.stringify(doneList)
                );
              } catch {}
            }
          }
        } catch {}

        if (!alreadyOnboarded) {
          setShowOnboarding(true);
        }

        if (!initialLessonId && doneList.length > 0) {
          const nextResume = Math.min(QUANTS_LESSONS.length, Math.max(...doneList) + 1);
          setLessonNo(nextResume);
        }
      }
    });
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setActiveSectionId("topic-1");
    const updateActiveOnScroll = () => {
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>('[id^="topic-"], #lesson-pdfs, #lesson-practice')
      );
      if (sections.length === 0) return;

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSectionId(sections[sections.length - 1].id);
        return;
      }

      let currentId = sections[0].id;
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 180) {
          currentId = sec.id;
        }
      }
      setActiveSectionId(currentId);
    };

    const timer = window.setTimeout(updateActiveOnScroll, 120);
    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", updateActiveOnScroll);
    };
  }, [lessonNo]);

  const markComplete = (doneId: number, nextId?: number) => {
    setCompletedLessons((prev) => {
      const next = prev.includes(doneId) ? prev : [...prev, doneId];
      if (user?.email) {
        try {
          localStorage.setItem(
            `nextsem_ssc_quants_completed_${user.email}`,
            JSON.stringify(next)
          );
        } catch {}
      }
      const activeUid = auth.currentUser?.uid || user?.uid;
      if (activeUid) {
        void setDoc(
          doc(db, "users_progress", activeUid),
          {
            email: user?.email || null,
            displayName: user?.displayName || null,
            sscQuantsCompleted: next,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        ).catch(() => {});
      }
      return next;
    });
    if (nextId) {
      setLessonNo(nextId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#050816] text-slate-300">
        <div className="flex items-center gap-3 text-sm font-bold">
          <span className="w-4 h-4 rounded-full border-2 border-amber-400 border-t-transparent animate-spin" />
          <span>Checking NextSem account...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <SscAppleAuthGate
        redirectTo="/quants/lesson-1-number-systems"
        title="Master SSC Quants with NextSem"
        subtitle="Start Lesson 1: Number Systems & save your progress."
      />
    );
  }

  const lesson =
    QUANTS_LESSONS.find((l) => l.id === lessonNo) || QUANTS_LESSONS[0];
  const isAdminUser = Boolean(user?.email && ADMIN_EMAILS.has(user.email.toLowerCase()));
  const themeStyle = computeUserThemeStyles(themePrefs);

  if (showOnboarding && user?.email) {
    return (
      <div
        style={{
          ...themeStyle,
          backgroundColor: "var(--g-bg)",
          color: "var(--g-text)",
        }}
        className="min-h-screen px-4 sm:px-6 lg:px-8 py-6 sm:py-8 transition-colors duration-300"
      >
        <FirstTimeOnboardingModal
          userName={user.displayName}
          themePrefs={themePrefs}
          onUpdateTheme={updateThemePrefs}
          onComplete={() => {
            setShowOnboarding(false);
            try {
              localStorage.setItem(`nextsem_ssc_onboarded_${user.email}`, "1");
            } catch {}
            const activeUid = auth.currentUser?.uid || user.uid;
            if (activeUid) {
              void setDoc(
                doc(db, "users_progress", activeUid),
                {
                  email: user.email || null,
                  sscOnboarded: true,
                  sscThemePrefs: themePrefs,
                  updatedAt: new Date().toISOString(),
                },
                { merge: true }
              ).catch(() => {});
            }
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        ...themeStyle,
        backgroundColor: "var(--g-bg)",
        color: "var(--g-text)",
      }}
      className="min-h-screen px-4 sm:pl-6 sm:pr-24 lg:pl-8 lg:pr-24 py-6 sm:py-8 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Top Bar (Same layout as VBA Lesson 1) */}
        <div
          className="relative flex flex-wrap items-center justify-between gap-3 border-b pb-4"
          style={{ borderColor: "var(--g-border)" }}
        >
          <div className="flex flex-wrap items-center gap-2 max-w-full min-w-0">
            <button
              type="button"
              onClick={() => setPickerOpen((v) => !v)}
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-black transition cursor-pointer shadow-sm max-w-full min-w-0"
              style={{
                borderColor: "var(--g-accent)",
                backgroundColor: "var(--g-accent-soft)",
                color: "var(--g-accent)",
              }}
            >
              <NextSemLayersIcon className="w-4 h-4 shrink-0" />
              <span className="truncate">
                Quants &bull; L{lesson.id}: {lesson.title}
              </span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform ${
                  pickerOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <Link
              href="/chsl/quants"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl border text-xs sm:text-sm font-black transition hover:opacity-90 shrink-0"
              style={{
                borderColor: "var(--g-border)",
                backgroundColor: "var(--g-card)",
                color: "var(--g-text)",
              }}
            >
              <span>Quants Hub</span>
              <ArrowRight className="w-3.5 h-3.5" style={{ color: "var(--g-accent)" }} />
            </Link>
            <Link
              href="/test?subject=quants"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl border text-xs sm:text-sm font-black transition hover:opacity-90 shrink-0"
              style={{
                borderColor: "var(--g-accent)",
                backgroundColor: "var(--g-accent-soft)",
                color: "var(--g-accent)",
              }}
            >
              <span>CBT Mock Test →</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <LessonFocusToggle />

            {/* Clean Theme Switcher + Customize Popover */}
            <div className="relative">
              <div
                className="inline-flex items-center rounded-full border p-0.5 gap-0.5"
                style={{
                  borderColor: "var(--g-border)",
                  backgroundColor: "var(--g-card-alt)",
                }}
              >
                {(
                  [
                    ["light", <Sun key="s" className="w-3.5 h-3.5" />],
                    ["dark", <Moon key="m" className="w-3.5 h-3.5" />],
                    ["coffee", <Coffee key="c" className="w-3.5 h-3.5" />],
                  ] as const
                ).map(([mode, icon]) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => updateThemePrefs({ mode })}
                    aria-label={`Switch to ${mode} theme`}
                    className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition"
                    style={{
                      backgroundColor: theme === mode ? "var(--g-accent)" : "transparent",
                      color: theme === mode ? "#0b0f17" : "var(--g-muted)",
                    }}
                  >
                    {icon}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setThemeMenuOpen((v) => !v)}
                  title="Customize Accent & Brightness"
                  aria-label="Customize Accent & Brightness"
                  className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition border-l pl-0.5"
                  style={{
                    borderColor: "var(--g-border)",
                    color: themeMenuOpen ? "var(--g-accent)" : "var(--g-muted)",
                  }}
                >
                  <Palette className="w-3.5 h-3.5" />
                </button>
              </div>

              {themeMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setThemeMenuOpen(false)}
                  />
                  <div
                    className="absolute right-0 top-full mt-2 z-40 w-60 rounded-2xl border p-3.5 shadow-2xl space-y-3"
                    style={{
                      backgroundColor: "var(--g-card)",
                      borderColor: "var(--g-border)",
                    }}
                  >
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-black uppercase tracking-wider" style={{ color: "var(--g-muted)" }}>
                        Accent Color
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        {ACCENT_PRESETS.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => updateThemePrefs({ accent: p.id })}
                            title={p.label}
                            className={`w-6 h-6 rounded-full cursor-pointer transition-transform ${
                              themePrefs.accent === p.id ? "scale-110 ring-2 ring-offset-2 ring-slate-400" : "opacity-80 hover:opacity-100"
                            }`}
                            style={{ backgroundColor: theme === "light" ? p.lightHex : p.hex }}
                          />
                        ))}
                        <label
                          title="Custom Color"
                          className={`w-6 h-6 rounded-full border flex items-center justify-center cursor-pointer overflow-hidden ${
                            themePrefs.accent.startsWith("#") ? "scale-110 ring-2 ring-offset-2 ring-slate-400" : "opacity-85 hover:opacity-100"
                          }`}
                          style={{ borderColor: "var(--g-border)" }}
                        >
                          <input
                            type="color"
                            value={resolveAccentHex(themePrefs.accent, theme)}
                            onChange={(e) => updateThemePrefs({ accent: e.target.value })}
                            aria-label="Custom accent color"
                            className="w-8 h-8 border-0 p-0 cursor-pointer bg-transparent"
                          />
                        </label>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider" style={{ color: "var(--g-muted)" }}>
                        <span>{theme === "light" ? "Dimness" : "Darkness"}</span>
                        <span>{darkness}%</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={darkness}
                        aria-label="Theme darkness level"
                        onChange={(e) => updateThemePrefs({ darkness: Number(e.target.value) })}
                        className="w-full cursor-pointer"
                        style={{ accentColor: "var(--g-accent)" }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateThemePrefs({
                          accent: DEFAULT_THEME_PREFS.accent,
                          darkness: theme === "light" ? 25 : 50,
                        })
                      }
                      className="w-full py-1.5 rounded-xl border text-[11px] font-bold cursor-pointer transition hover:opacity-85 capitalize"
                      style={{
                        backgroundColor: "var(--g-card-alt)",
                        borderColor: "var(--g-border)",
                        color: "var(--g-muted)",
                      }}
                    >
                      Reset {theme} Theme
                    </button>
                  </div>
                </>
              )}
            </div>

            <Link
              href="/dashboard"
              title="Open Your Student Dashboard"
              className="inline-flex px-3.5 py-1.5 rounded-full border text-xs font-black whitespace-nowrap transition hover:opacity-90"
              style={{
                backgroundColor: "var(--g-accent-soft)",
                borderColor: "var(--g-accent)",
                color: "var(--g-accent)",
              }}
            >
              {user.displayName?.split(" ")[0] || "Learner"} ({completedLessons.length}/
              {QUANTS_LESSONS.length} ✓)
            </Link>

            <button
              type="button"
              onClick={() => void signOut(auth)}
              title="Sign out"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: "var(--g-card-alt)",
                borderColor: "var(--g-border)",
                color: "var(--g-muted)",
              }}
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Centered Compact Lesson Picker */}
          {pickerOpen && (
            <>
              <div
                className="fixed inset-0 z-30 bg-black/50 backdrop-blur-[2px]"
                onClick={() => setPickerOpen(false)}
              />
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-40 w-[95vw] max-w-2xl max-h-[75vh] flex flex-col rounded-2xl border border-slate-700 bg-[#0c1328] shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden text-left text-white">
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-800 bg-[#080d1c] shrink-0">
                  <span className="text-xs font-black text-amber-400">
                    SSC Quants &bull; 8 Lessons
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href="/pyqs"
                      onClick={() => setPickerOpen(false)}
                      className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-[11px] font-black"
                    >
                      PYQ Archive
                    </Link>
                    <Link
                      href="/exams"
                      onClick={() => setPickerOpen(false)}
                      className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-200 text-[11px] font-black"
                    >
                      SSC Exams Guide
                    </Link>
                    <Link
                      href="/hub"
                      onClick={() => setPickerOpen(false)}
                      className="px-2.5 py-1 rounded-lg bg-indigo-500/20 border border-indigo-400/50 text-indigo-200 text-[11px] font-black"
                    >
                      All PDFs Hub
                    </Link>
                    <Link
                      href="/timetable"
                      onClick={() => setPickerOpen(false)}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 text-[11px] font-black"
                    >
                      Timetable
                    </Link>
                    <button
                      type="button"
                      onClick={() => setPickerOpen(false)}
                      className="w-7 h-7 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="p-3 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {QUANTS_LESSONS.map((l) => {
                    const isCur = l.id === lesson.id;
                    const isDone = completedLessons.includes(l.id);
                    return (
                      <button
                        key={l.id}
                        type="button"
                        onClick={() => {
                          setLessonNo(l.id);
                          setPickerOpen(false);
                        }}
                        className={`p-3 rounded-xl border text-left cursor-pointer transition ${
                          isCur
                            ? "border-amber-400 bg-amber-500/15"
                            : "border-slate-800 bg-slate-900/60 hover:border-slate-600"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-black text-amber-400">
                            Lesson {l.id}
                          </span>
                          {isDone && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-black">
                              ✓ Done
                            </span>
                          )}
                        </div>
                        <div className="text-sm font-extrabold text-white mt-0.5">
                          {l.title}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Student Progress Bar + Quick L1..L8 Stepper (Shown on Exit Focus) */}
        <div data-ssc-focus-hide className="space-y-3">
          <div className="flex items-center justify-between text-xs font-bold" style={{ color: "var(--g-muted)" }}>
            <span>Quants Mastery Progress</span>
            <span style={{ color: "var(--g-accent)" }}>
              {Math.round((completedLessons.length / QUANTS_LESSONS.length) * 100)}% ({completedLessons.length}/{QUANTS_LESSONS.length} Units)
            </span>
          </div>
          <div className="h-2 w-full rounded-full overflow-hidden" style={{ backgroundColor: "var(--g-card-alt)" }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.max(4, Math.round((completedLessons.length / QUANTS_LESSONS.length) * 100))}%`,
                backgroundColor: "var(--g-accent)",
              }}
            />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            {QUANTS_LESSONS.map((l) => {
              const isCur = l.id === lesson.id;
              const isDone = completedLessons.includes(l.id);
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLessonNo(l.id)}
                  title={`Lesson ${l.id}: ${l.title}`}
                  className="px-3 py-1 rounded-full border text-xs font-black cursor-pointer transition"
                  style={{
                    backgroundColor: isCur
                      ? "var(--g-accent)"
                      : isDone
                      ? "var(--g-accent-soft)"
                      : "var(--g-card)",
                    borderColor: isCur || isDone ? "var(--g-accent)" : "var(--g-border)",
                    color: isCur ? "#0b0f17" : isDone ? "var(--g-accent)" : "var(--g-muted)",
                  }}
                >
                  L{l.id} {isDone && !isCur ? "✓" : ""}
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimal Lesson Body (Exact VBA Lesson 1 Style) */}
        <div className="space-y-8 text-center">
          <div className="space-y-3">
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-black uppercase tracking-widest"
              style={{
                backgroundColor: "var(--g-accent-soft)",
                borderColor: "var(--g-accent)",
                color: "var(--g-accent)",
              }}
            >
              <NextSemQuantsIcon className="w-4 h-4" />
              Lesson {lesson.id} of {QUANTS_LESSONS.length} &bull; {lesson.module}
            </span>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
              {lesson.title}
            </h1>
            <p
              data-ssc-focus-hide
              className="text-lg sm:text-xl font-medium max-w-2xl mx-auto"
              style={{ color: "var(--g-muted)" }}
            >
              {lesson.subtitle}
            </p>
          </div>

          {/* Single Clean Lesson Card */}
          <div
            className="rounded-3xl border p-6 sm:p-8 space-y-8 shadow-2xl text-left"
            style={{
              backgroundColor: "var(--g-card)",
              borderColor: "var(--g-border)",
            }}
          >
            {/* 1. Textbook Concept + Derivation + Encircled Formula Box + Solved PYQ */}
            {lesson.teachingBlocks && lesson.teachingBlocks.length > 0 ? (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0"
                      style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
                    >
                      1
                    </span>
                    <span className="text-xs sm:text-sm font-black uppercase tracking-wider" style={{ color: "var(--g-accent)" }}>
                      Step 1 &bull; Concept, Derivation &amp; Solved PYQs
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {lesson.teachingBlocks.map((blk, idx) => (
                      <a
                        key={blk.topicTitle}
                        href={`#topic-${idx + 1}`}
                        className="px-2.5 py-1 rounded-full border text-[11px] font-bold transition"
                        style={{
                          backgroundColor: "var(--g-card-alt)",
                          borderColor: "var(--g-border)",
                          color: "var(--g-muted)",
                        }}
                      >
                        {blk.topicTitle.split(" ")[0]}
                      </a>
                    ))}
                    <a
                      href="#lesson-pdfs"
                      className="px-2.5 py-1 rounded-full border text-[11px] font-bold"
                      style={{
                        backgroundColor: "var(--g-card-alt)",
                        borderColor: "var(--g-border)",
                        color: "var(--g-muted)",
                      }}
                    >
                      PDFs
                    </a>
                    <a
                      href="#lesson-practice"
                      className="px-2.5 py-1 rounded-full border text-[11px] font-bold"
                      style={{
                        backgroundColor: "var(--g-accent-soft)",
                        borderColor: "var(--g-accent)",
                        color: "var(--g-accent)",
                      }}
                    >
                      Practice
                    </a>
                  </div>
                </div>

                <div className="space-y-8 divide-y" style={{ borderColor: "var(--g-border)" }}>
                  {lesson.teachingBlocks.map((blk, bIdx) => {
                    const solOpen = pyqOpenMap[blk.topicTitle] ?? true;
                    const solMode = pyqModeMap[blk.topicTitle] ?? "trick";
                    return (
                      <div
                        id={`topic-${bIdx + 1}`}
                        key={blk.topicTitle}
                        className={bIdx > 0 ? "pt-8 scroll-mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start" : "scroll-mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start"}
                        style={{ borderColor: "var(--g-border)" }}
                      >
                        {/* Left Column: Concept + Derivation + Important Formula Box */}
                        <div className="lg:col-span-6 space-y-4">
                          <h2 className="text-xl sm:text-2xl font-black tracking-tight flex items-center gap-3" style={{ color: "var(--g-text)" }}>
                            <span
                              className="w-7 h-7 rounded-xl text-xs font-black flex items-center justify-center shrink-0"
                              style={{ backgroundColor: "var(--g-accent-soft)", color: "var(--g-accent)" }}
                            >
                              {bIdx + 1}
                            </span>
                            <span>{blk.topicTitle.replace(/^\d+\.\d+\s*/, "")}</span>
                          </h2>

                          <div className="text-base sm:text-[17px] leading-relaxed whitespace-pre-line" style={{ color: "var(--g-muted)" }}>
                            <MathText text={blk.whyAndDerivation} />
                          </div>

                          <div
                            className="rounded-2xl border px-5 py-5 text-center transition"
                            style={{
                              background: "linear-gradient(135deg, var(--g-accent-soft) 0%, var(--g-card-alt) 100%)",
                              borderColor: "var(--g-accent)",
                            }}
                          >
                            <div
                              className="inline-block px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-2.5"
                              style={{
                                backgroundColor: "var(--g-card)",
                                color: "var(--g-accent)",
                              }}
                            >
                              Important Formula &bull; {blk.formulaBoxTitle}
                            </div>
                            <div className="text-lg sm:text-xl font-black max-w-full" style={{ color: "var(--g-text)" }}>
                              <MathText text={blk.formulaBoxExpr} />
                            </div>
                          </div>
                        </div>

                        {/* Right Column: Exact SSC PYQ + 5-30s Trick / Detailed Process */}
                        <div
                          className="lg:col-span-6 rounded-2xl border p-4 sm:p-5 space-y-3"
                          style={{
                            backgroundColor: "var(--g-card-alt)",
                            borderColor: "var(--g-border)",
                          }}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="space-y-0.5">
                              <span
                                className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider"
                                style={{
                                  backgroundColor: "var(--g-accent-soft)",
                                  color: "var(--g-accent)",
                                }}
                              >
                                {blk.pyqTag}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  openPdfModal({
                                    label: `${blk.pyqTag} — ${blk.pyqSource}`,
                                    url: blk.pyqSourceUrl || "/pyqs",
                                    kind: "worksheet",
                                  })
                                }
                                className="inline-flex items-center gap-1 text-[11px] font-semibold hover:underline cursor-pointer text-left"
                                style={{ color: "var(--g-accent)" }}
                              >
                                <span>{blk.pyqSource}</span>
                                <ExternalLink className="w-3 h-3 shrink-0" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setPyqOpenMap((m) => ({ ...m, [blk.topicTitle]: !solOpen }))
                              }
                              className="text-xs font-black px-3 py-1 rounded-full border cursor-pointer transition shrink-0"
                              style={{
                                borderColor: "var(--g-border)",
                                backgroundColor: "var(--g-card)",
                                color: "var(--g-accent)",
                              }}
                            >
                              {solOpen ? "Hide Solution" : "Show Solution"}
                            </button>
                          </div>

                          <div className="text-base sm:text-lg font-extrabold leading-relaxed" style={{ color: "var(--g-text)" }}>
                            <MathText text={blk.pyqQuestion} />
                          </div>

                          {solOpen && (
                            <div className="space-y-2.5 pt-1">
                              <div className="inline-flex rounded-xl border p-0.5 gap-1" style={{ borderColor: "var(--g-border)", backgroundColor: "var(--g-card)" }}>
                                <button
                                  type="button"
                                  onClick={() => setPyqModeMap((m) => ({ ...m, [blk.topicTitle]: "trick" }))}
                                  className="px-3 py-1.5 rounded-lg text-xs font-black cursor-pointer transition"
                                  style={{
                                    backgroundColor: solMode === "trick" ? "var(--g-accent)" : "transparent",
                                    color: solMode === "trick" ? "#0b0f17" : "var(--g-muted)",
                                  }}
                                >
                                  ⚡ 5–30s Exam Trick
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setPyqModeMap((m) => ({ ...m, [blk.topicTitle]: "detail" }))}
                                  className="px-3 py-1.5 rounded-lg text-xs font-black cursor-pointer transition"
                                  style={{
                                    backgroundColor: solMode === "detail" ? "var(--g-accent)" : "transparent",
                                    color: solMode === "detail" ? "#0b0f17" : "var(--g-muted)",
                                  }}
                                >
                                  📘 Detailed Process
                                </button>
                              </div>
                              <div
                                className="rounded-xl border p-4 text-sm sm:text-base leading-7"
                                style={{
                                  backgroundColor: "var(--g-card)",
                                  borderColor: "var(--g-border)",
                                  color: "var(--g-text)",
                                }}
                              >
                                <MathText
                                  text={solMode === "trick" ? blk.pyqQuickTrick : blk.pyqDetailed}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span
                    className="w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
                  >
                    1
                  </span>
                  <span className="text-xs sm:text-sm font-black uppercase tracking-wider" style={{ color: "var(--g-accent)" }}>
                    Step 1 &bull; Key Formulas
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {lesson.formulas.map((f) => (
                    <div
                      key={f.label}
                      className="rounded-2xl border-2 p-3.5"
                      style={{
                        backgroundColor: "var(--g-card-alt)",
                        borderColor: "var(--g-accent)",
                        boxShadow: "0 0 0 2px var(--g-accent-soft)",
                      }}
                    >
                      <div
                        className="text-[11px] font-bold uppercase tracking-wider"
                        style={{ color: "var(--g-accent)" }}
                      >
                        {f.label}
                      </div>
                      <div className="text-sm sm:text-base font-extrabold mt-1">
                        <MathText text={f.expr} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. Lesson PDFs (Preview + Open + OneNote) */}
            <div id="lesson-pdfs" className="scroll-mt-6 space-y-3 pt-2">
              <div className="flex items-center gap-2">
                <span
                  className="w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0"
                  style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
                >
                  2
                </span>
                <span className="text-xs sm:text-sm font-black uppercase tracking-wider" style={{ color: "var(--g-accent)" }}>
                  Step 2 &bull; Notes &amp; Teaching Worksheet PDFs
                </span>
              </div>
              <div className="space-y-2.5">
                {lesson.pdfs.map((pdf) => (
                  <div
                    key={pdf.label}
                    className="rounded-2xl border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    style={{
                      backgroundColor: "var(--g-card-alt)",
                      borderColor: "var(--g-border)",
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <NextSemNotesIcon
                        className="w-4 h-4 shrink-0"
                      />
                      <span className="text-sm font-bold truncate">{pdf.label}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {isPreviewablePdf(pdf.url) && (
                        <button
                          type="button"
                          onClick={() => setPreviewPdf(pdf)}
                          className="min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          style={{
                            backgroundColor: "var(--g-card)",
                            borderColor: "var(--g-border)",
                            color: "var(--g-text)",
                          }}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Preview</span>
                        </button>
                      )}
                      <a
                        href={pdf.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[38px] px-3.5 py-1.5 rounded-xl font-bold text-xs inline-flex items-center gap-1.5"
                        style={{
                          backgroundColor: "var(--g-accent)",
                          color: "#0b0f17",
                        }}
                      >
                        <span>Open PDF</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      {isAdminUser && isPreviewablePdf(pdf.url) && (
                        <a
                          href={`nextsem-onenote://${encodeURIComponent(pdf.url)}`}
                          className="min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1"
                          style={{
                            backgroundColor: "var(--g-card)",
                            borderColor: "var(--g-accent)",
                            color: "var(--g-accent)",
                          }}
                        >
                          <span>✏️ OneNote</span>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Quick Practice Check */}
            <div id="lesson-practice" className="scroll-mt-6 space-y-3 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
                  >
                    3
                  </span>
                  <span className="text-xs sm:text-sm font-black uppercase tracking-wider" style={{ color: "var(--g-accent)" }}>
                    Step 3 &bull; Quick Practice Check
                  </span>
                </div>
                <span
                  className="text-xs font-black px-2.5 py-1 rounded-full border"
                  style={{
                    backgroundColor: "var(--g-accent-soft)",
                    borderColor: "var(--g-accent)",
                    color: "var(--g-accent)",
                  }}
                >
                  Score: {lesson.questions.filter((q, idx) => selectedAnswers[`${lesson.id}-${idx}`] === q.answerIndex).length}/{lesson.questions.length}
                </span>
              </div>
              <div className="space-y-4">
                {lesson.questions.map((item, qIdx) => {
                  const qKey = `${lesson.id}-${qIdx}`;
                  const chosen = selectedAnswers[qKey];
                  const optionLetters = ["A", "B", "C", "D"];
                  return (
                    <div
                      key={qKey}
                      className="rounded-2xl border p-4 sm:p-5 space-y-3"
                      style={{
                        backgroundColor: "var(--g-card-alt)",
                        borderColor: "var(--g-border)",
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        {item.examMeta && (
                          <span
                            className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider"
                            style={{
                              backgroundColor: "var(--g-accent-soft)",
                              color: "var(--g-accent)",
                            }}
                          >
                            {item.examMeta}
                          </span>
                        )}
                        {item.source && (
                          <a
                            href={item.sourceUrl || "/pyqs"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-semibold hover:underline"
                            style={{ color: "var(--g-accent)" }}
                          >
                            <span>{item.source}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        )}
                      </div>
                      <div className="text-sm sm:text-base font-extrabold leading-relaxed">
                        Q{qIdx + 1}. <MathText text={item.q} />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {item.options.map((opt, oIdx) => {
                          const isSelected = chosen === oIdx;
                          const isCorrect = oIdx === item.answerIndex;
                          let bg = "var(--g-card)";
                          let bd = "var(--g-border)";
                          if (chosen !== undefined) {
                            if (isCorrect) {
                              bg = "rgba(16,185,129,0.2)";
                              bd = "#10b981";
                            } else if (isSelected) {
                              bg = "rgba(244,63,94,0.2)";
                              bd = "#f43f5e";
                            }
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                setSelectedAnswers((prev) => ({
                                  ...prev,
                                  [qKey]: oIdx,
                                }))
                              }
                              className="px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer transition text-left flex items-center gap-2.5"
                              style={{ backgroundColor: bg, borderColor: bd }}
                            >
                              <span
                                className="w-6 h-6 rounded-full border text-[11px] font-black flex items-center justify-center shrink-0"
                                style={{ borderColor: bd }}
                              >
                                {optionLetters[oIdx] || oIdx + 1}
                              </span>
                              <MathText text={opt} />
                            </button>
                          );
                        })}
                      </div>
                      {chosen !== undefined && (
                        <div className="space-y-2 pt-1">
                          <div className="text-xs font-black">
                            {chosen === item.answerIndex ? (
                              <span className={theme === "light" ? "text-emerald-700" : "text-emerald-400"}>
                                ✓ Correct!
                              </span>
                            ) : (
                              <span className={theme === "light" ? "text-rose-700" : "text-rose-400"}>
                                ✗ Incorrect — check both methods below:
                              </span>
                            )}
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            <div
                              className={`rounded-xl border p-3 space-y-1 ${
                                theme === "light"
                                  ? "border-amber-400 bg-amber-50"
                                  : "border-amber-500/40 bg-amber-500/10"
                              }`}
                            >
                              <div
                                className={`text-[11px] font-black uppercase tracking-wider ${
                                  theme === "light" ? "text-amber-800" : "text-amber-300"
                                }`}
                              >
                                ⚡ Quick Competition Trick (5–30s)
                              </div>
                              <div
                                className="text-xs leading-relaxed"
                                style={{ color: "var(--g-text)" }}
                              >
                                <MathText text={item.quickTrick} />
                              </div>
                            </div>
                            <div
                              className={`rounded-xl border p-3 space-y-1 ${
                                theme === "light"
                                  ? "border-sky-400 bg-sky-50"
                                  : "border-sky-500/40 bg-sky-500/10"
                              }`}
                            >
                              <div
                                className={`text-[11px] font-black uppercase tracking-wider ${
                                  theme === "light" ? "text-sky-800" : "text-sky-300"
                                }`}
                              >
                                📘 Detailed Process (Concept)
                              </div>
                              <div
                                className="text-xs leading-relaxed"
                                style={{ color: "var(--g-text)" }}
                              >
                                <MathText text={item.detailedAnswer} />
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              {lesson.id > 1 ? (
                <button
                  type="button"
                  onClick={() => setLessonNo(lesson.id - 1)}
                  className="inline-flex items-center gap-2 min-h-[52px] px-6 rounded-2xl border text-base font-bold cursor-pointer"
                  style={{ borderColor: "var(--g-border)" }}
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back: Lesson {lesson.id - 1}</span>
                </button>
              ) : (
                <div />
              )}

              {lesson.id < QUANTS_LESSONS.length ? (
                <button
                  type="button"
                  onClick={() => markComplete(lesson.id, lesson.id + 1)}
                  className="inline-flex items-center gap-2 min-h-[52px] px-7 rounded-2xl font-black text-base sm:text-lg transition cursor-pointer"
                  style={{
                    backgroundColor: "var(--g-accent)",
                    color: "#0b0f17",
                  }}
                >
                  <span>Complete &amp; Next: Lesson {lesson.id + 1}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => markComplete(lesson.id)}
                  className="inline-flex items-center gap-2 min-h-[52px] px-7 rounded-2xl font-black text-base sm:text-lg transition cursor-pointer"
                  style={{
                    backgroundColor: "var(--g-accent)",
                    color: "#0b0f17",
                  }}
                >
                  <Check className="w-5 h-5" />
                  <span>
                    {completedLessons.includes(lesson.id)
                      ? "All 8 Quants Lessons Completed ✓"
                      : "Complete Final Lesson 8"}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* PDF Preview Modal */}
      {previewPdf && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={closePdfModal}
        >
          <div
            className="w-full max-w-5xl h-[88vh] rounded-2xl border flex flex-col overflow-hidden shadow-2xl"
            style={{
              backgroundColor: "var(--g-card)",
              borderColor: "var(--g-border)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2"
              style={{
                borderColor: "var(--g-border)",
                backgroundColor: "var(--g-card-alt)",
              }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={closePdfModal}
                  className="min-h-[36px] px-3 py-1 rounded-xl border text-xs font-black inline-flex items-center gap-1 cursor-pointer shrink-0"
                  style={{
                    backgroundColor: "var(--g-card)",
                    borderColor: "var(--g-border)",
                    color: "var(--g-text)",
                  }}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <h3 className="text-sm sm:text-base font-black truncate">
                  {previewPdf.label}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {isAdminUser && (
                  <a
                    href={`nextsem-onenote://${encodeURIComponent(previewPdf.url)}`}
                    className="min-h-[38px] px-3 py-1.5 rounded-xl border font-bold text-xs inline-flex items-center gap-1.5"
                    style={{
                      backgroundColor: "var(--g-card)",
                      borderColor: "var(--g-accent)",
                      color: "var(--g-accent)",
                    }}
                  >
                    <span>✏️ OneNote</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={closePdfModal}
                  aria-label="Close PDF preview"
                  className="min-w-[38px] min-h-[38px] rounded-xl border flex items-center justify-center cursor-pointer"
                  style={{
                    borderColor: "var(--g-border)",
                    color: "var(--g-text)",
                  }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              src={getPdfPreviewUrl(previewPdf.url)}
              title={previewPdf.label}
              className="flex-1 w-full border-0 bg-white"
              allow="autoplay"
            />
          </div>
        </div>
      )}

      {/* Right-Side Vertical Navigation Slider Indicator */}
      <RightSectionSlider
        lesson={lesson}
        activeSectionId={activeSectionId}
        onSelectSection={(id) => {
          setActiveSectionId(id);
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      />
    </div>
  );
}

function RightSectionSlider({
  lesson,
  activeSectionId,
  onSelectSection,
}: {
  lesson: { teachingBlocks?: { topicTitle: string }[] };
  activeSectionId: string;
  onSelectSection: (id: string) => void;
}) {
  const items = [
    ...(lesson.teachingBlocks || []).map((blk, idx) => ({
      id: `topic-${idx + 1}`,
      short: blk.topicTitle.split(" ")[0],
      title: blk.topicTitle,
    })),
    { id: "lesson-pdfs", short: "PDFs", title: "Notes & Worksheet PDFs" },
    { id: "lesson-practice", short: "Practice", title: "Quick Practice Check" },
  ];

  const activeIdx = Math.max(
    0,
    items.findIndex((it) => it.id === activeSectionId)
  );
  const progressPct =
    items.length > 1 ? Math.round((activeIdx / (items.length - 1)) * 100) : 100;

  return (
    <aside
      aria-label="Lesson section slider"
      className="fixed right-2 sm:right-3 top-1/2 -translate-y-1/2 z-40 hidden sm:flex items-center select-none"
    >
      <div
        className="relative flex flex-col items-stretch gap-1 p-1.5 pr-2.5 rounded-2xl border backdrop-blur-md shadow-md"
        style={{
          backgroundColor: "var(--g-card)",
          borderColor: "var(--g-border)",
        }}
      >
        {/* Continuous vertical track */}
        <div
          aria-hidden="true"
          className="absolute right-1 top-2 bottom-2 w-[2px] rounded-full"
          style={{ backgroundColor: "var(--g-border)" }}
        />

        {/* Smoothly gliding active indicator bar */}
        <div
          aria-hidden="true"
          className="absolute right-[3px] w-[4px] rounded-full transition-all duration-300 ease-out"
          style={{
            height: `${Math.max(12, 84 / Math.max(1, items.length))}%`,
            top: `${8 + (activeIdx / Math.max(1, items.length)) * 84}%`,
            backgroundColor: "var(--g-accent)",
          }}
        />

        {items.map((item) => {
          const isActive = item.id === activeSectionId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              className="group relative px-2 py-0.5 rounded-full text-[10px] leading-tight font-bold transition-all duration-200 cursor-pointer text-center"
              style={{
                backgroundColor: isActive ? "var(--g-accent-soft)" : "transparent",
                color: isActive ? "var(--g-accent)" : "var(--g-muted)",
              }}
            >
              {/* Hover tooltip with full section title */}
              <span
                className="pointer-events-none absolute right-full mr-2.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shadow-md"
                style={{
                  backgroundColor: "var(--g-card)",
                  borderColor: "var(--g-border)",
                  color: "var(--g-text)",
                }}
              >
                {item.title}
              </span>
              {item.short}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
