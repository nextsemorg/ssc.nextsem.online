"use client";

import React, { useState } from "react";
import { ArrowRight, BookOpen, CheckCircle2, Coffee, Compass, Moon, Sun, X } from "lucide-react";
import { NextSemLogoIcon } from "@/components/NextSemIcons";
import {
  ACCENT_PRESETS,
  DEFAULT_THEME_PREFS,
  resolveAccentHex,
  type ThemeMode,
  type UserThemePrefs,
} from "@/lib/sscTheme";

interface FirstTimeOnboardingModalProps {
  userName?: string | null;
  themePrefs: UserThemePrefs;
  onUpdateTheme: (patch: Partial<UserThemePrefs>) => void;
  onComplete: () => void;
}

/**
 * Full-page immersive first-time Welcome & Theme Setup experience (shown once per account).
 */
export default function FirstTimeOnboardingModal({
  userName,
  themePrefs,
  onUpdateTheme,
  onComplete,
}: FirstTimeOnboardingModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const firstName = (userName || "Aspirant").split(" ")[0];

  return (
    <div className="min-h-[82vh] w-full max-w-4xl mx-auto flex flex-col justify-center py-6 sm:py-10 px-2">
      {/* Top Immersive Header */}
      <div className="flex items-center justify-between gap-4 pb-6 border-b" style={{ borderColor: "var(--g-border)" }}>
        <div className="flex items-center gap-3">
          <span style={{ color: "var(--g-accent)" }}>
            <NextSemLogoIcon className="w-8 h-8" />
          </span>
          <div>
            <div className="text-xs font-black uppercase tracking-wider" style={{ color: "var(--g-accent)" }}>
              Step {step} of 2 &bull; {step === 1 ? "Welcome to NextSem SSC" : "Personalize Your Study Space"}
            </div>
            <div className="text-xs" style={{ color: "var(--g-muted)" }}>
              One-time setup &mdash; saved to your Google account
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="px-3.5 py-1.5 rounded-full border text-xs font-bold cursor-pointer inline-flex items-center gap-1.5 transition hover:opacity-80"
          style={{ borderColor: "var(--g-border)", backgroundColor: "var(--g-card)", color: "var(--g-muted)" }}
        >
          <span>Skip to Lesson 1</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {step === 1 ? (
        <div className="py-8 space-y-8">
          <div className="space-y-3 max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Welcome, <span style={{ color: "var(--g-accent)" }}>{firstName}</span>!
            </h1>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--g-muted)" }}>
              <strong>NextSem SSC</strong> aapka focused, distraction-free preparation portal hai — CGL, CHSL, MTS, GD aur CPO ke liye.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: <BookOpen className="w-5 h-5" />,
                title: "Textbook-Style Quants",
                desc: "Concept derivations, encircled formula boxes & exact date/shift PYQs with 5–30s tricks.",
              },
              {
                icon: <Compass className="w-5 h-5" />,
                title: "Shift-Wise PYQ Archive",
                desc: "35+ clean SSC question papers & worksheets directly previewable inside the site.",
              },
              {
                icon: <CheckCircle2 className="w-5 h-5" />,
                title: "Auto Cloud Sync",
                desc: "Aapka lesson progress aur preferred theme har device par Google account me sync rehta hai.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-3xl border space-y-3"
                style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
              >
                <span
                  className="w-10 h-10 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: "var(--g-accent-soft)", color: "var(--g-accent)" }}
                >
                  {item.icon}
                </span>
                <div className="text-sm font-black">{item.title}</div>
                <p className="text-xs leading-relaxed" style={{ color: "var(--g-muted)" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="min-h-[50px] px-8 rounded-2xl font-black text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition hover:opacity-95 shadow-lg"
              style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
            >
              <span>Choose Your Theme</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Theme Controls */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                Apni Study Theme Chunein
              </h2>
              <p className="text-xs sm:text-sm" style={{ color: "var(--g-muted)" }}>
                Poori site par live preview dekhein — baad me bhi top bar se kabhi change kar sakte hain.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  { mode: "light" as ThemeMode, label: "Light Textbook", icon: <Sun className="w-5 h-5" /> },
                  { mode: "dark" as ThemeMode, label: "Dark Focus", icon: <Moon className="w-5 h-5" /> },
                  { mode: "coffee" as ThemeMode, label: "Warm Coffee", icon: <Coffee className="w-5 h-5" /> },
                ]
              ).map((t) => {
                const active = themePrefs.mode === t.mode;
                return (
                  <button
                    key={t.mode}
                    type="button"
                    onClick={() => onUpdateTheme({ mode: t.mode })}
                    className="p-4 rounded-2xl border flex flex-col items-center gap-2 text-xs font-bold cursor-pointer transition"
                    style={{
                      backgroundColor: active ? "var(--g-accent-soft)" : "var(--g-card)",
                      borderColor: active ? "var(--g-accent)" : "var(--g-border)",
                      color: active ? "var(--g-accent)" : "var(--g-text)",
                    }}
                  >
                    {t.icon}
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              <div className="text-xs font-black uppercase tracking-wider" style={{ color: "var(--g-muted)" }}>
                Accent Color
              </div>
              <div className="flex flex-wrap gap-2">
                {ACCENT_PRESETS.map((p) => {
                  const active = themePrefs.accent === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onUpdateTheme({ accent: p.id })}
                      className="px-3.5 py-2 rounded-full border text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition"
                      style={{
                        backgroundColor: active ? "var(--g-accent-soft)" : "var(--g-card)",
                        borderColor: active ? p.hex : "var(--g-border)",
                      }}
                    >
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: p.hex }} />
                      <span>{p.label}</span>
                    </button>
                  );
                })}
                <label
                  className="px-3.5 py-2 rounded-full border text-xs font-bold inline-flex items-center gap-2 cursor-pointer transition"
                  style={{
                    backgroundColor: themePrefs.accent.startsWith("#") ? "var(--g-accent-soft)" : "var(--g-card)",
                    borderColor: themePrefs.accent.startsWith("#") ? themePrefs.accent : "var(--g-border)",
                  }}
                >
                  <input
                    type="color"
                    value={resolveAccentHex(themePrefs.accent, themePrefs.mode)}
                    onChange={(e) => onUpdateTheme({ accent: e.target.value })}
                    className="w-4 h-4 rounded-full border-0 p-0 bg-transparent cursor-pointer"
                    aria-label="Pick custom accent color"
                  />
                  <span>Custom</span>
                </label>
              </div>
            </div>

            <div
              className="p-4 rounded-2xl border space-y-2"
              style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Surface Darkness / Contrast</span>
                <div className="flex items-center gap-2">
                  <span style={{ color: "var(--g-accent)" }}>{themePrefs.darkness}%</span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateTheme({
                        accent: DEFAULT_THEME_PREFS.accent,
                        darkness: themePrefs.mode === "light" ? 25 : 50,
                      })
                    }
                    className="px-2 py-0.5 rounded-full border text-[10px] font-bold cursor-pointer capitalize"
                    style={{ borderColor: "var(--g-border)", color: "var(--g-muted)" }}
                  >
                    Reset {themePrefs.mode}
                  </button>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={themePrefs.darkness}
                onChange={(e) => onUpdateTheme({ darkness: Number(e.target.value) })}
                style={{ accentColor: "var(--g-accent)" }}
                className="w-full cursor-pointer"
              />
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="min-h-[48px] px-5 rounded-2xl border font-bold text-xs cursor-pointer"
                style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)", color: "var(--g-muted)" }}
              >
                Back
              </button>
              <button
                type="button"
                onClick={onComplete}
                className="flex-1 min-h-[48px] rounded-2xl font-black text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition hover:opacity-95 shadow-lg"
                style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
              >
                <span>Save &amp; Start Lesson 1</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Live Lesson Preview Card */}
          <div
            className="lg:col-span-5 rounded-3xl border p-5 space-y-3 shadow-sm"
            style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
          >
            <div className="text-[11px] font-black uppercase tracking-wider" style={{ color: "var(--g-accent)" }}>
              Live Lesson Preview
            </div>
            <div className="text-base font-black">
              1.1 Classification of Numbers &amp; Sum Formula
            </div>
            <div
              className="p-3.5 rounded-2xl border text-xs space-y-1.5"
              style={{ backgroundColor: "var(--g-accent-soft)", borderColor: "var(--g-accent)" }}
            >
              <div className="font-black" style={{ color: "var(--g-accent)" }}>
                Important Formula
              </div>
              <div className="font-semibold">
                Sum of first n natural numbers = n(n + 1) / 2
              </div>
            </div>
            <div
              className="p-3 rounded-xl border text-xs"
              style={{ backgroundColor: "var(--g-card-alt)", borderColor: "var(--g-border)", color: "var(--g-muted)" }}
            >
              SSC CGL Tier I &bull; Exact Shift PYQ + 5–30s Quick Trick
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
