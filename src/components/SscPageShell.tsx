"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, type User } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { ChevronDown, Coffee, Moon, Sun, X } from "lucide-react";
import { auth, db } from "@/lib/firebase";
import LessonFocusToggle from "@/components/LessonFocusToggle";
import { NextSemLayersIcon } from "@/components/NextSemIcons";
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
  const [user, setUser] = useState<User | null>(null);
  const [navOpen, setNavOpen] = useState(false);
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
        {/* Unified Top Bar */}
        <div
          className="relative flex flex-wrap items-center justify-between gap-3 border-b pb-4"
          style={{ borderColor: "var(--g-border)" }}
        >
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

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <LessonFocusToggle />

            {/* Per-User Theme Switcher + Accent Dots + Brightness Slider */}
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
          </div>

          {navOpen && (
            <>
              <div
                className="fixed inset-0 z-30 bg-black/50 backdrop-blur-[2px]"
                onClick={() => setNavOpen(false)}
              />
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-40 w-[95vw] max-w-lg rounded-2xl border border-slate-700 bg-[#0c1328] shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden text-left text-white">
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-[#080d1c]">
                  <span className="text-xs font-black text-amber-400">NextSem SSC Navigation</span>
                  <button
                    type="button"
                    onClick={() => setNavOpen(false)}
                    className="w-7 h-7 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="p-3 grid grid-cols-2 gap-2 text-xs font-black">
                  <Link href="/" onClick={() => setNavOpen(false)} className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-400">
                    Quants Lesson 1
                  </Link>
                  <Link href="/pyqs" onClick={() => setNavOpen(false)} className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-400">
                    PYQ Papers Archive
                  </Link>
                  <Link href="/exams" onClick={() => setNavOpen(false)} className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-400">
                    SSC Exams Guide
                  </Link>
                  <Link href="/hub" onClick={() => setNavOpen(false)} className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-400">
                    All PDFs Hub
                  </Link>
                  <Link href="/timetable" onClick={() => setNavOpen(false)} className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-400">
                    Daily Timetable
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>

        {children}
      </div>
    </div>
  );
}
