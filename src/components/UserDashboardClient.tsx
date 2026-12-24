"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, type User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  FileText,
  Landmark,
  Palette,
} from "lucide-react";
import { auth, db } from "@/lib/firebase";
import SscPageShell from "@/components/SscPageShell";
import SscAppleAuthGate from "@/components/SscAppleAuthGate";
import { QUANTS_LESSONS, getQuantsLessonSlug } from "@/data/quantsLessons";
import {
  DEFAULT_THEME_PREFS,
  resolveAccentHex,
  type UserThemePrefs,
} from "@/lib/sscTheme";

export default function UserDashboardClient() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [completedPdfIds, setCompletedPdfIds] = useState<string[]>([]);
  const [themePrefs, setThemePrefs] = useState<UserThemePrefs>(DEFAULT_THEME_PREFS);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setAuthReady(true);
      if (!u?.email) return;

      try {
        const lRaw = localStorage.getItem(`nextsem_ssc_quants_completed_${u.email}`);
        if (lRaw) setCompletedLessons(JSON.parse(lRaw));
        const pRaw = localStorage.getItem(`nextsem_ssc_completed_${u.email}`);
        if (pRaw) setCompletedPdfIds(JSON.parse(pRaw));
        const tRaw = localStorage.getItem(`nextsem_ssc_theme_${u.email}`);
        if (tRaw) setThemePrefs({ ...DEFAULT_THEME_PREFS, ...JSON.parse(tRaw) });
      } catch {}

      try {
        const snap = await getDoc(doc(db, "users_progress", u.uid));
        if (snap.exists()) {
          const data = snap.data() as {
            sscQuantsCompleted?: number[];
            sscCompletedIds?: string[];
            sscThemePrefs?: Partial<UserThemePrefs>;
          };
          if (Array.isArray(data.sscQuantsCompleted)) setCompletedLessons(data.sscQuantsCompleted);
          if (Array.isArray(data.sscCompletedIds)) setCompletedPdfIds(data.sscCompletedIds);
          if (data.sscThemePrefs) setThemePrefs({ ...DEFAULT_THEME_PREFS, ...data.sscThemePrefs });
        }
      } catch {}
    });
    return () => unsub();
  }, []);

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#060913] text-slate-300 text-sm font-bold">
        Loading your NextSem SSC Dashboard...
      </div>
    );
  }

  if (!user) {
    return (
      <SscAppleAuthGate
        redirectTo="/dashboard"
        title="Sign in for Your SSC Dashboard"
        subtitle="Track your Quants lessons, marked PDFs & saved study theme."
      />
    );
  }

  const nextLessonNo =
    completedLessons.length > 0
      ? Math.min(QUANTS_LESSONS.length, Math.max(...completedLessons) + 1)
      : 1;
  const nextSlug = getQuantsLessonSlug(nextLessonNo);
  const pct = Math.round((completedLessons.length / Math.max(1, QUANTS_LESSONS.length)) * 100);
  const accentHex = resolveAccentHex(themePrefs.accent, themePrefs.mode);

  return (
    <SscPageShell sectionLabel="Student Dashboard">
      <div className="space-y-7">
        {/* Profile + Resume Hero */}
        <section
          className="rounded-3xl border p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
        >
          <div className="space-y-1.5">
            <div className="text-xs font-black uppercase tracking-wider" style={{ color: "var(--g-accent)" }}>
              NextSem SSC Student Portal
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Welcome back, {user.displayName?.split(" ")[0] || "Aspirant"}!
            </h1>
            <p className="text-xs sm:text-sm" style={{ color: "var(--g-muted)" }}>
              {user.email} &bull; Cloud-synced across devices
            </p>
          </div>

          <Link
            href={`/quants/${nextSlug}`}
            className="min-h-[48px] px-6 rounded-2xl font-black text-sm inline-flex items-center justify-center gap-2 shrink-0 transition hover:opacity-95 shadow-md"
            style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
          >
            <span>Continue Lesson {nextLessonNo}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div
            className="rounded-2xl border p-5 space-y-3"
            style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider" style={{ color: "var(--g-muted)" }}>
                Quants Progress
              </span>
              <BookOpen className="w-4 h-4" style={{ color: "var(--g-accent)" }} />
            </div>
            <div className="text-3xl font-black">
              {completedLessons.length} / {QUANTS_LESSONS.length}
            </div>
            <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: "var(--g-border)" }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${pct}%`, backgroundColor: "var(--g-accent)" }}
              />
            </div>
            <div className="text-xs font-semibold" style={{ color: "var(--g-muted)" }}>
              {pct}% syllabus completed
            </div>
          </div>

          <div
            className="rounded-2xl border p-5 space-y-2.5"
            style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider" style={{ color: "var(--g-muted)" }}>
                Marked PDFs &amp; Notes
              </span>
              <FileText className="w-4 h-4" style={{ color: "var(--g-accent)" }} />
            </div>
            <div className="text-3xl font-black">{completedPdfIds.length}</div>
            <p className="text-xs" style={{ color: "var(--g-muted)" }}>
              PDFs marked Done in SSC Hub &amp; PYQ Archive
            </p>
            <Link
              href="/chsl"
              className="inline-flex items-center gap-1 text-xs font-black hover:underline"
              style={{ color: "var(--g-accent)" }}
            >
              <span>Open PDF Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div
            className="rounded-2xl border p-5 space-y-2.5"
            style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider" style={{ color: "var(--g-muted)" }}>
                Saved Study Theme
              </span>
              <Palette className="w-4 h-4" style={{ color: "var(--g-accent)" }} />
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-5 h-5 rounded-full border" style={{ backgroundColor: accentHex, borderColor: "var(--g-border)" }} />
              <span className="text-lg font-black capitalize">{themePrefs.mode} Mode</span>
            </div>
            <p className="text-xs" style={{ color: "var(--g-muted)" }}>
              Darkness: {themePrefs.darkness}% &bull; Top bar se kabhi customize karein
            </p>
          </div>
        </section>

        {/* Quants Lessons Checklist */}
        <section
          className="rounded-3xl border p-6 space-y-4"
          style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-black">Quants Curriculum Tracker</h2>
              <p className="text-xs" style={{ color: "var(--g-muted)" }}>
                Tap any lesson to open derivations, formula boxes &amp; exact SSC PYQs.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {QUANTS_LESSONS.map((l) => {
              const isDone = completedLessons.includes(l.id);
              const slug = getQuantsLessonSlug(l.id);
              return (
                <Link
                  key={l.id}
                  href={`/quants/${slug}`}
                  className="p-4 rounded-2xl border flex items-center justify-between gap-3 transition hover:-translate-y-0.5"
                  style={{
                    backgroundColor: isDone ? "var(--g-accent-soft)" : "var(--g-card-alt)",
                    borderColor: isDone ? "var(--g-accent)" : "var(--g-border)",
                  }}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-[11px] font-black uppercase" style={{ color: "var(--g-accent)" }}>
                      Lesson {l.id}
                    </div>
                    <div className="text-sm font-bold truncate">{l.title}</div>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full text-[11px] font-black shrink-0 inline-flex items-center gap-1"
                    style={{
                      backgroundColor: isDone ? "var(--g-accent)" : "var(--g-card)",
                      color: isDone ? "#0b0f17" : "var(--g-muted)",
                    }}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Done</span>
                      </>
                    ) : (
                      <span>Start →</span>
                    )}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Quick Portals */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { href: "/pyqs", title: "SSC PYQ Archive", desc: "35+ Shift-wise Previous Year Question PDFs", icon: <FileText className="w-4 h-4" /> },
            { href: "/exams", title: "SSC Exams Guide", desc: "CGL, CHSL, MTS, GD, CPO & Steno patterns", icon: <Landmark className="w-4 h-4" /> },
            { href: "/timetable", title: "Study Timetable", desc: "Daily & weekly SSC prep schedule", icon: <Calendar className="w-4 h-4" /> },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="p-5 rounded-2xl border space-y-2 transition hover:-translate-y-0.5"
              style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
            >
              <div className="flex items-center justify-between">
                <span style={{ color: "var(--g-accent)" }}>{card.icon}</span>
                <ArrowRight className="w-4 h-4" style={{ color: "var(--g-muted)" }} />
              </div>
              <div className="text-sm font-black">{card.title}</div>
              <div className="text-xs" style={{ color: "var(--g-muted)" }}>
                {card.desc}
              </div>
            </Link>
          ))}
        </section>
      </div>
    </SscPageShell>
  );
}
