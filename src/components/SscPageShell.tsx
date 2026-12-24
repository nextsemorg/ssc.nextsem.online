"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { onAuthStateChanged, type User } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import {
  BarChart3,
  BookOpen,
  Calendar,
  ChevronDown,
  Clock,
  Coffee,
  FileText,
  GraduationCap,
  Home,
  Layers,
  Menu,
  Moon,
  Sun,
  User as UserIcon,
  X,
} from "lucide-react";
import { auth, db } from "@/lib/firebase";
import LessonFocusToggle from "@/components/LessonFocusToggle";
import { NextSemLayersIcon, NextSemLogoIcon } from "@/components/NextSemIcons";
import {
  ACCENT_PRESETS,
  DEFAULT_THEME_PREFS,
  computeUserThemeStyles,
  resolveAccentHex,
  type UserThemePrefs,
} from "@/lib/sscTheme";

interface SscPageShellProps {
  sectionLabel: string;
  children: React.ReactNode;
}

export default function SscPageShell({ sectionLabel, children }: SscPageShellProps) {
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [themePrefs, setThemePrefs] = useState<UserThemePrefs>(DEFAULT_THEME_PREFS);
  const theme = themePrefs.mode;
  const darkness = themePrefs.darkness;

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u?.email) {
        try {
          const tRaw = localStorage.getItem(`nextsem_ssc_theme_${u.email}`);
          if (tRaw) setThemePrefs({ ...DEFAULT_THEME_PREFS, ...JSON.parse(tRaw) });
        } catch {}
        try {
          const snap = await getDoc(doc(db, "users_progress", u.uid));
          if (snap.exists()) {
            const data = snap.data() as { sscThemePrefs?: Partial<UserThemePrefs> };
            if (data.sscThemePrefs) {
              const merged = { ...DEFAULT_THEME_PREFS, ...data.sscThemePrefs };
              setThemePrefs(merged);
              try {
                localStorage.setItem(`nextsem_ssc_theme_${u.email}`, JSON.stringify(merged));
              } catch {}
            }
          }
        } catch {}
      }
    });
    return () => unsub();
  }, []);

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

  return (
    <div
      style={{
        ...computeUserThemeStyles(themePrefs),
        backgroundColor: "var(--g-bg)",
        color: "var(--g-text)",
      }}
      className="min-h-screen px-4 sm:px-6 lg:px-8 py-6 sm:py-8 transition-colors"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Unified Top Bar: v2 Clean Mobile-First Header vs v1 Classic Pill */}
        <div
          className="relative flex flex-wrap items-center justify-between gap-3 border-b pb-3.5"
          style={{ borderColor: "var(--g-border)" }}
        >
          {(themePrefs.uiVersion ?? "v2") === "v1" ? (
            <button
              type="button"
              onClick={() => setNavOpen((v) => !v)}
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-black transition cursor-pointer shadow-sm max-w-full min-w-0"
              style={{
                borderColor: "var(--g-accent)",
                backgroundColor: "var(--g-accent-soft)",
                color: "var(--g-accent)",
              }}
            >
              <NextSemLayersIcon className="w-4 h-4 shrink-0" />
              <span className="truncate">{sectionLabel}</span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform ${navOpen ? "rotate-180" : ""}`}
              />
            </button>
          ) : (
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setNavOpen(true)}
                aria-label="Open navigation menu"
                className="w-9 h-9 rounded-xl border flex items-center justify-center cursor-pointer transition hover:opacity-85 shrink-0"
                style={{
                  borderColor: "var(--g-border)",
                  backgroundColor: "var(--g-card)",
                  color: "var(--g-text)",
                }}
              >
                <Menu className="w-4 h-4" />
              </button>
              <Link href="/cbt" className="inline-flex items-center gap-2 min-w-0">
                <span style={{ color: "var(--g-accent)" }}>
                  <NextSemLogoIcon className="w-7 h-7 shrink-0" />
                </span>
                <span className="text-base sm:text-lg font-black tracking-tight truncate">
                  NextSem <span style={{ color: "var(--g-accent)" }}>SSC</span>
                </span>
              </Link>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {(themePrefs.uiVersion ?? "v2") === "v2" && (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-black text-xs transition hover:opacity-90 shadow-sm"
                style={{
                  backgroundColor: "var(--g-accent)",
                  color: "#0b0f17",
                }}
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>{user?.displayName?.split(" ")[0] || "Dashboard"}</span>
              </Link>
            )}
            <LessonFocusToggle />

            {/* Version 1 Classic Inline Theme Pill (shown only when uiVersion === "v1") */}
            {(themePrefs.uiVersion ?? "v2") === "v1" && (
              <div
                className="inline-flex items-center rounded-full border p-0.5 gap-1"
                style={{ borderColor: "var(--g-border)", backgroundColor: "var(--g-card-alt)" }}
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
              <div
                className="hidden sm:flex items-center gap-1 pl-1.5 pr-1.5 border-l"
                style={{ borderColor: "var(--g-border)" }}
              >
                {ACCENT_PRESETS.slice(0, 6).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => updateThemePrefs({ accent: p.id })}
                    title={`Accent: ${p.label}`}
                    aria-label={`Select ${p.label} accent`}
                    className={`w-3.5 h-3.5 rounded-full cursor-pointer transition-transform ${
                      themePrefs.accent === p.id ? "scale-125 ring-2 ring-white/80" : "opacity-70 hover:opacity-100"
                    }`}
                    style={{ backgroundColor: theme === "light" ? p.lightHex : p.hex }}
                  />
                ))}
                <label
                  title="Custom Color"
                  className="w-4 h-4 rounded-full border overflow-hidden cursor-pointer flex items-center justify-center"
                  style={{ borderColor: "var(--g-border)" }}
                >
                  <input
                    type="color"
                    value={resolveAccentHex(themePrefs.accent, theme)}
                    onChange={(e) => updateThemePrefs({ accent: e.target.value })}
                    aria-label="Custom accent color"
                    className="w-6 h-6 border-0 p-0 cursor-pointer bg-transparent"
                  />
                </label>
              </div>
              <div
                className="hidden sm:flex items-center gap-1 pl-1 pr-2 border-l"
                style={{ borderColor: "var(--g-border)" }}
              >
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={darkness}
                  aria-label="Theme darkness level"
                  onChange={(e) => updateThemePrefs({ darkness: Number(e.target.value) })}
                  className="w-14 cursor-pointer"
                  style={{ accentColor: "var(--g-accent)" }}
                  title={`Theme Brightness/Darkness: ${darkness}%`}
                />
                <span
                  className="text-[10px] font-bold tabular-nums w-7 text-right"
                  style={{ color: "var(--g-muted)" }}
                >
                  {darkness}%
                </span>
              </div>
            </div>
            )}
          </div>

          {navOpen && (
            <>
              <div
                className="fixed inset-0 z-40 bg-black/55 backdrop-blur-[2px]"
                onClick={() => setNavOpen(false)}
              />
              <aside
                aria-label="NextSem SSC Navigation Drawer"
                className="fixed inset-y-0 left-0 z-50 w-72 sm:w-80 border-r shadow-2xl flex flex-col overflow-hidden transition-transform"
                style={{
                  backgroundColor: "var(--g-card)",
                  borderColor: "var(--g-border)",
                  color: "var(--g-text)",
                }}
              >
                {/* Drawer Header */}
                <div
                  className="px-5 py-4 border-b flex items-center justify-between gap-2 shrink-0"
                  style={{ borderColor: "var(--g-border)" }}
                >
                  <div>
                    <div className="text-base font-black tracking-tight">NextSem SSC</div>
                    <div className="text-xs" style={{ color: "var(--g-muted)" }}>
                      Free SSC Exam Prep
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNavOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer"
                    style={{
                      backgroundColor: "var(--g-card-alt)",
                      borderColor: "var(--g-border)",
                      color: "var(--g-text)",
                    }}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Scrollable Drawer Links */}
                <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1 text-sm font-semibold">
                  <Link
                    href="/"
                    onClick={() => setNavOpen(false)}
                    className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition"
                    style={{
                      backgroundColor: pathname === "/" ? "var(--g-accent-soft)" : "transparent",
                      color: pathname === "/" ? "var(--g-accent)" : "var(--g-text)",
                    }}
                  >
                    <Home className="w-4 h-4 shrink-0" />
                    <span>Home</span>
                  </Link>

                  {/* Collapsible Courses Accordion */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setCoursesOpen((v) => !v)}
                      className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border transition cursor-pointer"
                      style={{
                        borderColor: coursesOpen ? "var(--g-accent)" : "transparent",
                        backgroundColor: coursesOpen ? "var(--g-card-alt)" : "transparent",
                      }}
                    >
                      <span className="flex items-center gap-3">
                        <GraduationCap className="w-4 h-4 shrink-0" />
                        <span>Courses</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${coursesOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {coursesOpen && (
                      <div className="pl-6 pr-2 py-1.5 space-y-1 text-xs font-bold">
                        {[
                          { label: "SSC CGL", href: "/exams/ssc-cgl", dot: "#f59e0b" },
                          { label: "SSC CHSL", href: "/chsl", dot: "#818cf8" },
                          { label: "SSC MTS", href: "/exams/ssc-mts", dot: "#10b981" },
                          { label: "SSC GD Constable", href: "/exams/ssc-gd", dot: "#22c55e" },
                          { label: "SSC CPO", href: "/exams/ssc-cpo", dot: "#38bdf8" },
                          { label: "SSC Stenographer", href: "/exams/ssc-steno", dot: "#a855f7" },
                        ].map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            onClick={() => setNavOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:opacity-85"
                            style={{ color: "var(--g-muted)" }}
                          >
                            <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: c.dot }} />
                            <span>{c.label}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  {[
                    { label: "Mock tests", href: "/mock", icon: <Clock className="w-4 h-4 shrink-0" /> },
                    { label: "CBT Portal", href: "/cbt", icon: <Layers className="w-4 h-4 shrink-0" /> },
                    { label: "Previous year papers", href: "/pyqs", icon: <FileText className="w-4 h-4 shrink-0" /> },
                    { label: "Quants Lessons", href: "/quants/lesson-1-number-systems", icon: <Layers className="w-4 h-4 shrink-0" /> },
                    { label: "CHSL Quants Syllabus", href: "/chsl/quants", icon: <BookOpen className="w-4 h-4 shrink-0" /> },
                    { label: "Study notes & PDFs", href: "/hub", icon: <FileText className="w-4 h-4 shrink-0" /> },
                    { label: "Daily Timetable", href: "/timetable", icon: <Calendar className="w-4 h-4 shrink-0" /> },
                    { label: "My Dashboard", href: "/dashboard", icon: <BarChart3 className="w-4 h-4 shrink-0" /> },
                  ].map((item) => {
                    const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setNavOpen(false)}
                        className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl border transition"
                        style={{
                          backgroundColor: active ? "#0f172a" : "transparent",
                          borderColor: active ? "var(--g-accent)" : "transparent",
                          color: active ? "#ffffff" : "var(--g-text)",
                        }}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </nav>

                {/* Bottom Version Switcher + Dark Mode Toggle Switch */}
                <div
                  className="px-5 py-3 border-t space-y-3 shrink-0"
                  style={{ borderColor: "var(--g-border)", backgroundColor: "var(--g-card-alt)" }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-black uppercase tracking-wider" style={{ color: "var(--g-muted)" }}>
                      UI Version
                    </span>
                    <div
                      className="inline-flex rounded-full border p-0.5 gap-0.5 text-[11px] font-black"
                      style={{ borderColor: "var(--g-border)", backgroundColor: "var(--g-card)" }}
                    >
                      {(
                        [
                          ["v2", "v2 Latest"],
                          ["v1", "v1 Classic"],
                        ] as const
                      ).map(([ver, label]) => {
                        const active = (themePrefs.uiVersion ?? "v2") === ver;
                        return (
                          <button
                            key={ver}
                            type="button"
                            onClick={() => updateThemePrefs({ uiVersion: ver })}
                            className="px-2.5 py-1 rounded-full cursor-pointer transition"
                            style={{
                              backgroundColor: active ? "var(--g-accent)" : "transparent",
                              color: active ? "#0b0f17" : "var(--g-muted)",
                            }}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-xs font-bold">
                      {theme === "dark" ? (
                        <Moon className="w-4 h-4" style={{ color: "var(--g-accent)" }} />
                      ) : (
                        <Sun className="w-4 h-4" style={{ color: "var(--g-accent)" }} />
                      )}
                      <span>Dark mode</span>
                    </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={theme === "dark"}
                    aria-label="Toggle dark mode"
                    onClick={() => updateThemePrefs({ mode: theme === "dark" ? "light" : "dark" })}
                    className="w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer flex items-center"
                    style={{
                      backgroundColor: theme === "dark" ? "var(--g-accent)" : "var(--g-border)",
                    }}
                  >
                    <span
                      className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        theme === "dark" ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                  </div>
                </div>
              </aside>
            </>
          )}
        </div>

        {children}
      </div>

      {/* 1-Tap Circular Floating Theme Toggle (Middle-Right Edge) */}
      <button
        type="button"
        onClick={() => updateThemePrefs({ mode: theme === "light" ? "dark" : "light" })}
        aria-label={theme === "light" ? "Switch to Dark theme" : "Switch to Light theme"}
        title={theme === "light" ? "Switch to Dark theme" : "Switch to Light theme"}
        className="fixed right-3 top-1/2 -translate-y-1/2 z-40 w-10 h-10 rounded-full border-2 shadow-xl flex items-center justify-center cursor-pointer transition-transform hover:scale-110"
        style={{
          backgroundColor: theme === "light" ? "#0f172a" : "#ffffff",
          borderColor: "var(--g-accent)",
          color: "var(--g-accent)",
        }}
      >
        {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
      </button>
    </div>
  );
}
