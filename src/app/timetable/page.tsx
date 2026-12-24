"use client";

import React, { useEffect, useState } from "react";
import { Bell, ExternalLink, Tv, Volume2 } from "lucide-react";
import SscPageShell from "@/components/SscPageShell";

interface BatchSlot {
  id: string;
  startMin: number;
  endMin: number;
  timeLabel: string;
  days: string;
  category: string;
  title: string;
  desc: string;
  links: { label: string; url: string }[];
}

const NEWS_DRIVE = "https://drive.google.com/drive/folders/1uZ4S5RhwDWLxU0261dXrztev2R71qY0a";
const CA_WORKSHEET = "https://worksheet.nextsem.online/?class=ca";

const GOVT_SLOTS: BatchSlot[] = [
  {
    id: "editorial",
    startMin: 8 * 60,
    endMin: 9 * 60,
    timeLabel: "08:00 – 09:00 AM",
    days: "Daily (Mon–Sat)",
    category: "Govt. Job Prep • Editorial",
    title: "Newspaper Editorial Reading & Explanation (The Hindu & Indian Express)",
    desc: "Morning editorial reading, vocabulary, and GS/Current Affairs OneNote worksheet.",
    links: [
      { label: "Daily Newspaper PDFs (Drive) ↗", url: NEWS_DRIVE },
      { label: "IE Delhi 07-12-2026 PDF ↗", url: "https://drive.google.com/file/d/1RnDSQ9e-Rd06U7MqyqIVMhxUN6_Wb0D7/view" },
      { label: "Editorial Worksheets (worksheet.nextsem.online) ↗", url: CA_WORKSHEET },
    ],
  },
  {
    id: "quant-reasoning",
    startMin: 9 * 60,
    endMin: 10 * 60,
    timeLabel: "09:00 – 10:00 AM",
    days: "MWF: Maths | TTS: Reasoning",
    category: "Govt. Job Prep",
    title: "Quantitative Aptitude (MWF) & Reasoning (TTS)",
    desc: "Mon/Wed/Fri: Speed Maths, Percentage, Number System. Tue/Thu/Sat: Coding-Decoding, Syllogism, Puzzles.",
    links: [
      { label: "Govt Job Maths Books (Drive) ↗", url: "https://drive.google.com/drive/folders/1--wr_oLk92GONn68ksF0RbH-fEYypk8Y" },
      { label: "Maths Portal ↗", url: "https://maths.nextsem.online" },
    ],
  },
  {
    id: "gs-block",
    startMin: 12 * 60,
    endMin: 14 * 60,
    timeLabel: "12:00 – 02:00 PM",
    days: "Daily (12–1 & 1–2 PM)",
    category: "UPSC / SSC / IBPS / UPPSC / Railway",
    title: "History, Polity, Economics, General Science & Environment",
    desc: "Two-hour General Studies block covering NCERT foundations, Indian Polity, Economy, and Environment.",
    links: [
      { label: "NCERT Books Portal ↗", url: "https://ncert.nextsem.online" },
      { label: "Quants Lesson 1 ↗", url: "/" },
    ],
  },
];

export default function GovtTimetablePage() {
  const [tvMode, setTvMode] = useState(false);
  const [nowMin, setNowMin] = useState(0);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("tv") === "1") setTvMode(true);
    }
    const tick = () => {
      const d = new Date();
      setNowMin(d.getHours() * 60 + d.getMinutes());
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const liveSlot = GOVT_SLOTS.find((s) => nowMin >= s.startMin && nowMin < s.endMin);
  const nextSlot = GOVT_SLOTS.find((s) => s.startMin > nowMin);

  const speakReminder = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const msg = liveSlot
      ? `Live batch now: ${liveSlot.timeLabel}, ${liveSlot.title}.`
      : nextSlot
        ? `Next Govt Job batch: ${nextSlot.timeLabel}, ${nextSlot.title}.`
        : "All Govt Job and Editorial batches for today are complete.";
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(msg));
  };

  return (
    <SscPageShell sectionLabel="SSC Hub • Daily Timetable">
      <div className={`space-y-6 ${tvMode ? "text-lg" : ""}`}>
        {/* Hero + Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              Daily Study Timetable
            </h1>
            <p data-ssc-focus-hide className="text-xs sm:text-sm font-semibold mt-1" style={{ color: "var(--g-muted)" }}>
              UPSC • SSC • IBPS • UPPSC • Railway • 08:00 AM Newspaper Editorial
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={speakReminder}
              className="min-h-[42px] px-4 py-2 rounded-xl border font-bold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
              style={{
                backgroundColor: "var(--g-accent-soft)",
                borderColor: "var(--g-accent)",
                color: "var(--g-accent)",
              }}
            >
              <Volume2 className="w-4 h-4" />
              <span>Speak Live Status</span>
            </button>
            <button
              type="button"
              onClick={() => setTvMode((v) => !v)}
              className="min-h-[42px] px-4 py-2 rounded-xl border font-bold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
              style={{
                backgroundColor: "var(--g-card)",
                borderColor: "var(--g-border)",
                color: "var(--g-text)",
              }}
            >
              <Tv className="w-4 h-4" />
              <span>{tvMode ? "Standard View" : "TV / Kitchen Mode"}</span>
            </button>
          </div>
        </div>

        {/* Live Status Banner */}
        <section
          className="rounded-3xl border-2 p-5 flex items-center gap-4"
          style={{
            backgroundColor: "var(--g-accent-soft)",
            borderColor: "var(--g-accent)",
          }}
        >
          <Bell className="w-7 h-7 shrink-0" style={{ color: "var(--g-accent)" }} />
          <div>
            <div className="text-xs font-mono font-black uppercase" style={{ color: "var(--g-accent)" }}>
              {liveSlot ? "● LIVE BATCH NOW" : nextSlot ? "⏱ UPCOMING GOVT BATCH" : "✓ TODAY'S BATCHES COMPLETE"}
            </div>
            <div className={tvMode ? "text-2xl font-black mt-1" : "text-lg font-black mt-0.5"}>
              {liveSlot
                ? `${liveSlot.timeLabel} — ${liveSlot.title}`
                : nextSlot
                  ? `Next: ${nextSlot.timeLabel} — ${nextSlot.title}`
                  : "Next batch: Tomorrow 08:00 AM (Newspaper Editorial)"}
            </div>
          </div>
        </section>

        {/* Slots */}
        <section className="space-y-4">
          {GOVT_SLOTS.map((slot) => {
            const isLive = liveSlot?.id === slot.id;
            return (
              <article
                key={slot.id}
                className="rounded-3xl border p-5 sm:p-6 space-y-3 shadow-lg"
                style={{
                  backgroundColor: "var(--g-card)",
                  borderColor: isLive ? "var(--g-accent)" : "var(--g-border)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="px-3 py-1 rounded-lg font-mono text-xs sm:text-sm font-black"
                    style={{
                      backgroundColor: "var(--g-accent-soft)",
                      color: "var(--g-accent)",
                    }}
                  >
                    {slot.timeLabel} • {slot.days}
                  </span>
                  <span className="text-xs font-bold" style={{ color: "var(--g-muted)" }}>
                    {slot.category}
                  </span>
                </div>
                <h2 className={tvMode ? "text-2xl font-black" : "text-lg sm:text-xl font-black"}>
                  {slot.title}
                </h2>
                <p className="text-sm" style={{ color: "var(--g-muted)" }}>
                  {slot.desc}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {slot.links.map((lk) => (
                    <a
                      key={lk.label}
                      href={lk.url}
                      target={lk.url.startsWith("http") ? "_blank" : undefined}
                      rel={lk.url.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="min-h-[42px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
                      style={{
                        backgroundColor: "var(--g-card-alt)",
                        borderColor: "var(--g-border)",
                        color: "var(--g-text)",
                      }}
                    >
                      <span>{lk.label}</span>
                      {lk.url.startsWith("http") && <ExternalLink className="w-3.5 h-3.5" />}
                    </a>
                  ))}
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </SscPageShell>
  );
}
