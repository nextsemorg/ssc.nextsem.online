"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getRedirectResult, onAuthStateChanged, signOut, type User } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import {
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  Coffee,
  Copy,
  ExternalLink,
  Eye,
  FileText,
  FolderOpen,
  Landmark,
  Layers,
  LayoutGrid,
  List,
  LogOut,
  Megaphone,
  Moon,
  Plus,
  Search,
  ScrollText,
  Sun,
  Trash2,
  X,
} from "lucide-react";
import { auth, db } from "@/lib/firebase";
import SscAppleAuthGate from "@/components/SscAppleAuthGate";
import LessonFocusToggle from "@/components/LessonFocusToggle";
import {
  GOVT_EXAMS,
  INITIAL_GOVT_RESOURCES,
  type GovtResourceItem,
  type ResourceType,
} from "@/data/govtExamsData";

import {
  ACCENT_PRESETS,
  DEFAULT_THEME_PREFS,
  computeUserThemeStyles,
  resolveAccentHex,
  type ThemeMode,
  type UserThemePrefs,
} from "@/lib/sscTheme";

const STORAGE_KEY = "nextsem_govt_custom_resources_v1";
const DARKNESS_KEY = "nextsem_theme_darkness";
const VIEW_MODE_KEY = "nextsem_govt_view_mode";
const ADMIN_EMAILS = new Set([
  "ssc.nextsem@gmail.com",
  "nextsem.ssc@gmail.com",
  "nextsem.academy@gmail.com",
]);

function isPreviewableUrl(url: string): boolean {
  return /drive\.google\.com\/file\/d\/|docs\.google\.com\/(document|spreadsheets|presentation)\/d\/|\.pdf(\?|$)/i.test(
    url
  );
}

function getPdfPreviewUrl(url: string): string {
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (driveMatch) {
    return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
  }
  const docsMatch = url.match(/docs\.google\.com\/(document|spreadsheets|presentation)\/d\/([^/]+)/i);
  if (docsMatch) {
    return `https://docs.google.com/${docsMatch[1]}/d/${docsMatch[2]}/preview`;
  }
  return url;
}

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

const THEME_STYLES: Record<ThemeMode, React.CSSProperties> = {
  light: {
    ["--g-bg" as string]: "#f8fafc",
    ["--g-card" as string]: "#ffffff",
    ["--g-card-alt" as string]: "#f1f5f9",
    ["--g-border" as string]: "#cbd5e1",
    ["--g-text" as string]: "#0f172a",
    ["--g-muted" as string]: "#475569",
    ["--g-accent" as string]: "#059669",
    ["--g-accent-soft" as string]: "rgba(16, 185, 129, 0.12)",
  },
  dark: {
    ["--g-bg" as string]: "#0a0f1c",
    ["--g-card" as string]: "#111827",
    ["--g-card-alt" as string]: "#0f172a",
    ["--g-border" as string]: "#1f2937",
    ["--g-text" as string]: "#f8fafc",
    ["--g-muted" as string]: "#94a3b8",
    ["--g-accent" as string]: "#10b981",
    ["--g-accent-soft" as string]: "rgba(16, 185, 129, 0.15)",
  },
  coffee: {
    ["--g-bg" as string]: "#17110d",
    ["--g-card" as string]: "#221913",
    ["--g-card-alt" as string]: "#1b140f",
    ["--g-border" as string]: "#3b2c22",
    ["--g-text" as string]: "#f3e7d9",
    ["--g-muted" as string]: "#c4af99",
    ["--g-accent" as string]: "#e09f5a",
    ["--g-accent-soft" as string]: "rgba(224, 159, 90, 0.15)",
  },
};

const TYPE_META: Record<ResourceType, { label: string; icon: React.ReactNode }> = {
  syllabus: { label: "Syllabus", icon: <ScrollText className="w-4 h-4" /> },
  advertisement: { label: "Advertisement", icon: <Megaphone className="w-4 h-4" /> },
  pyq: { label: "PYQs", icon: <FileText className="w-4 h-4" /> },
  notes: { label: "Books & Notes", icon: <BookOpen className="w-4 h-4" /> },
};

const CATEGORIES = ["All", "SSC CGL", "SSC CHSL", "SSC MTS", "SSC GD", "SSC CPO", "SSC Steno"] as const;

interface GovtPortalClientProps {
  initialCategory?: (typeof CATEGORIES)[number];
  initialSearch?: string;
  pageTitle?: string;
  pageSubtitle?: string;
  isDedicatedChsl?: boolean;
  isChslQuants?: boolean;
}

export default function GovtPortalClient({
  initialCategory = "All",
  initialSearch = "",
  pageTitle = "SSC Exams Hub",
  pageSubtitle = "ssc.nextsem.online • Syllabus • Notifications • PYQs",
  isDedicatedChsl = false,
  isChslQuants = false,
}: GovtPortalClientProps = {}) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerTab, setPickerTab] = useState<(typeof CATEGORIES)[number]>("All");
  const [completedIds, setCompletedIds] = useState<string[]>([]);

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
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>(initialCategory);
  const [resourceType, setResourceType] = useState<"all" | ResourceType>("all");
  const [search, setSearch] = useState(initialSearch);
  const [customItems, setCustomItems] = useState<GovtResourceItem[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [previewItem, setPreviewItem] = useState<GovtResourceItem | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);

  // Add resource form state
  const [examId, setExamId] = useState(GOVT_EXAMS[0].id);
  const [newType, setNewType] = useState<ResourceType>("pyq");
  const [newTitle, setNewTitle] = useState("");
  const [newYear, setNewYear] = useState("2026");
  const [newLang, setNewLang] = useState<"English" | "Hindi" | "Bilingual">("Bilingual");
  const [newUrl, setNewUrl] = useState("");
  const [newNotes, setNewNotes] = useState("");

  useEffect(() => {
    void getRedirectResult(auth).catch(() => {});
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setAuthReady(true);
      if (u?.email) {
        try {
          const tRaw = localStorage.getItem(`nextsem_ssc_theme_${u.email}`);
          if (tRaw) setThemePrefs({ ...DEFAULT_THEME_PREFS, ...JSON.parse(tRaw) });
          const cRaw = localStorage.getItem(`nextsem_ssc_completed_${u.email}`);
          if (cRaw) setCompletedIds(JSON.parse(cRaw));
        } catch {}
        try {
          const snap = await getDoc(doc(db, "users_progress", u.uid));
          if (snap.exists()) {
            const data = snap.data() as {
              sscCompletedIds?: string[];
              sscThemePrefs?: Partial<UserThemePrefs>;
            };
            if (data.sscThemePrefs) {
              const merged = { ...DEFAULT_THEME_PREFS, ...data.sscThemePrefs };
              setThemePrefs(merged);
              try {
                localStorage.setItem(`nextsem_ssc_theme_${u.email}`, JSON.stringify(merged));
              } catch {}
            }
            if (Array.isArray(data.sscCompletedIds)) {
              setCompletedIds(data.sscCompletedIds);
              try {
                localStorage.setItem(
                  `nextsem_ssc_completed_${u.email}`,
                  JSON.stringify(data.sscCompletedIds)
                );
              } catch {}
            }
          }
        } catch {}
      }
    });
    return () => unsub();
  }, []);

  const toggleCompleted = (id: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      if (user?.email) {
        try {
          localStorage.setItem(`nextsem_ssc_completed_${user.email}`, JSON.stringify(next));
        } catch {}
      }
      const activeUid = auth.currentUser?.uid || user?.uid;
      if (activeUid) {
        void setDoc(
          doc(db, "users_progress", activeUid),
          {
            email: user?.email || null,
            displayName: user?.displayName || null,
            sscCompletedIds: next,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        ).catch(() => {});
      }
      return next;
    });
  };

  useEffect(() => {
    try {
      const savedView = localStorage.getItem(VIEW_MODE_KEY);
      if (savedView === "grid" || savedView === "list") setViewMode(savedView);
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setCustomItems(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const allResources = useMemo(() => {
    const seen = new Set<string>();
    const merged: GovtResourceItem[] = [];
    for (const item of [...customItems, ...INITIAL_GOVT_RESOURCES]) {
      const key = item.pdfUrl || item.id;
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push(item);
    }
    return merged;
  }, [customItems]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allResources.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (resourceType !== "all" && item.type !== resourceType) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.examName.toLowerCase().includes(q) ||
        item.yearOrCycle.toLowerCase().includes(q) ||
        (item.notes || "").toLowerCase().includes(q)
      );
    });
  }, [allResources, category, resourceType, search]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newUrl.trim()) return;
    const exam = GOVT_EXAMS.find((ex) => ex.id === examId) || GOVT_EXAMS[0];
    const item: GovtResourceItem = {
      id: `custom-${Date.now()}`,
      examId: exam.id,
      examName: exam.name,
      category: exam.category,
      type: newType,
      title: newTitle.trim(),
      yearOrCycle: newYear.trim() || "2026",
      language: newLang,
      pdfUrl: newUrl.trim(),
      officialPortalUrl: exam.officialUrl,
      notes: newNotes.trim() || undefined,
    };
    const next = [item, ...customItems];
    setCustomItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setNewTitle("");
    setNewUrl("");
    setNewNotes("");
    setShowAddModal(false);
  };

  const handleDeleteCustom = (id: string) => {
    const next = customItems.filter((x) => x.id !== id);
    setCustomItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleCopyJson = () => {
    navigator.clipboard?.writeText(JSON.stringify(customItems, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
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
    return <SscAppleAuthGate />;
  }

  const isAdminUser = Boolean(user?.email && ADMIN_EMAILS.has(user.email.toLowerCase()));

  return (
    <div
      style={{
        ...computeUserThemeStyles(themePrefs),
        backgroundColor: "var(--g-bg)",
        color: "var(--g-text)",
      }}
      className="min-h-screen flex flex-col transition-colors px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
    >
      <div className="max-w-5xl w-full mx-auto space-y-8 flex-1">
        {/* Top Bar (Exact VBA Lesson Style: Module/Exam Picker + Focus + Theme + Progress) */}
        <div
          className="relative flex flex-wrap items-center justify-between gap-3 border-b pb-4"
          style={{ borderColor: "var(--g-border)" }}
        >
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
            <Layers className="w-4 h-4 shrink-0" />
            <span className="truncate">
              SSC Hub &bull; {category} ({filtered.length} PDFs)
            </span>
            <ChevronDown
              className={`w-4 h-4 shrink-0 transition-transform ${pickerOpen ? "rotate-180" : ""}`}
            />
          </button>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <LessonFocusToggle />

            {/* Compact Theme Switcher + Darkness Slider */}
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
                  onChange={(e) => {
                    updateThemePrefs({ darkness: Number(e.target.value) });
                  }}
                  className="w-14 cursor-pointer"
                  style={{ accentColor: "var(--g-accent)" }}
                  title={`Theme Darkness: ${darkness}%`}
                />
                <span className="text-[10px] font-bold tabular-nums w-7 text-right" style={{ color: "var(--g-muted)" }}>
                  {darkness}%
                </span>
              </div>
            </div>

            <span
              className="inline-flex px-3.5 py-1.5 rounded-full border text-xs font-black whitespace-nowrap"
              style={{
                backgroundColor: "var(--g-accent-soft)",
                borderColor: "var(--g-accent)",
                color: "var(--g-accent)",
              }}
            >
              {user.displayName?.split(" ")[0] || "Aspirant"} ({completedIds.length}/{allResources.length} ✓)
            </span>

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

          {/* Centered Compact Tabbed Exam & Resource Picker */}
          {pickerOpen && (
            <>
              <div
                className="fixed inset-0 z-30 bg-black/50 backdrop-blur-[2px]"
                onClick={() => setPickerOpen(false)}
              />
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 z-40 w-[95vw] max-w-3xl max-h-[75vh] flex flex-col rounded-2xl border border-slate-700 bg-[#0c1328] shadow-[0_24px_60px_rgba(0,0,0,0.9)] overflow-hidden text-left text-white">
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-800 bg-[#080d1c] shrink-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setPickerTab(cat);
                          setCategory(cat);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-black cursor-pointer transition ${
                          pickerTab === cat
                            ? "bg-amber-500 text-slate-950"
                            : "bg-slate-800/80 text-slate-300 hover:bg-slate-700"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href="/chsl"
                      onClick={() => setPickerOpen(false)}
                      className="px-2.5 py-1 rounded-lg bg-indigo-500/20 border border-indigo-400/50 text-indigo-200 text-[11px] font-black"
                    >
                      /chsl Hub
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
                <div className="p-3 overflow-y-auto space-y-1.5">
                  {allResources
                    .filter((r) => pickerTab === "All" || r.category === pickerTab)
                    .map((r) => {
                      const isDone = completedIds.includes(r.id);
                      return (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => {
                            setCategory(r.category);
                            setPreviewItem(r);
                            setPickerOpen(false);
                          }}
                          className="w-full px-3 py-2 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-amber-500/60 flex items-center justify-between gap-2 text-left cursor-pointer transition"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-extrabold text-white truncate">
                              {r.title}
                            </div>
                            <div className="text-[11px] text-slate-400">
                              {r.category} &bull; {TYPE_META[r.type].label} &bull; {r.language}
                            </div>
                          </div>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-black shrink-0 ${
                              isDone
                                ? "bg-amber-500/20 text-amber-300 border border-amber-400/50"
                                : "bg-slate-800 text-slate-400"
                            }`}
                          >
                            {isDone ? "✓ Done" : "Preview"}
                          </span>
                        </button>
                      );
                    })}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Centered Hero Header (Hidden in Focus Mode, shown on Exit Focus) */}
        <div data-ssc-focus-hide className="space-y-3 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-black uppercase tracking-widest"
              style={{
                backgroundColor: "var(--g-accent-soft)",
                borderColor: "var(--g-accent)",
                color: "var(--g-accent)",
              }}
            >
              <Landmark className="w-4 h-4" />
              {category === "All" ? "SSC Exams Hub • Live Prep" : `${category} • Dedicated Track`}
            </span>
            <Link
              href={isChslQuants ? "/chsl" : isDedicatedChsl ? "/" : "/chsl"}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-black"
              style={{
                backgroundColor: "var(--g-card)",
                borderColor: "var(--g-border)",
                color: "var(--g-text)",
              }}
            >
              {isChslQuants ? "← SSC CHSL" : isDedicatedChsl ? "← All SSC Exams" : "SSC CHSL Hub (/chsl)"}
            </Link>
            {isAdminUser && (
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-black text-xs cursor-pointer"
                style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add PDF Link</span>
              </button>
            )}
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">
            {pageTitle}
          </h1>
          <p className="text-base sm:text-xl font-medium" style={{ color: "var(--g-muted)" }}>
            {pageSubtitle}
          </p>
        </div>

        {/* Main Content */}
        <main className="w-full space-y-6">
        {/* Dedicated SSC CHSL Section */}
        {!isDedicatedChsl ? (
          <section
            data-ssc-focus-hide
            className="rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            style={{
              backgroundColor: "var(--g-card)",
              borderColor: "var(--g-accent)",
            }}
          >
            <div className="space-y-1">
              <div className="text-xs font-black uppercase tracking-wider" style={{ color: "var(--g-accent)" }}>
                Dedicated Exam Section • SSC CHSL (10+2)
              </div>
              <h2 className="text-base sm:text-lg font-black">
                SSC CHSL Dedicated Portal (<code className="text-xs px-1.5 py-0.5 rounded bg-black/25">/chsl</code>)
              </h2>
              <p className="text-xs sm:text-sm" style={{ color: "var(--g-muted)" }}>
                LDC, JSA &amp; DEO Tier I + Tier II Syllabus, PYQs, Polity &amp; Maths Notes in one dedicated link.
              </p>
            </div>
            <Link
              href="/chsl"
              className="min-h-[44px] px-4 py-2.5 rounded-xl font-extrabold text-sm inline-flex items-center justify-center gap-2 shrink-0"
              style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
            >
              <span>Open SSC CHSL (/chsl)</span>
              <ExternalLink className="w-4 h-4" />
            </Link>
          </section>
        ) : isChslQuants ? (
          <section
            className="rounded-2xl border p-4 sm:p-6 space-y-5"
            style={{
              backgroundColor: "var(--g-card)",
              borderColor: "var(--g-accent)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-black uppercase tracking-wider" style={{ color: "var(--g-accent)" }}>
                  Staff Selection Commission (LDC / JSA / DEO) &bull; Official Syllabus
                </div>
                <h2 className="text-lg sm:text-2xl font-black mt-0.5">
                  SSC CHSL (10+2) — Official Quantitative Aptitude Syllabus
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setPreviewItem({
                      id: "ssc-chsl-quants-official-syllabus",
                      examId: "ssc-chsl",
                      examName: "SSC CHSL (10+2)",
                      category: "SSC CHSL",
                      type: "syllabus",
                      title: "SSC CHSL (10+2) — Official Quantitative Aptitude Syllabus PDF",
                      yearOrCycle: "Official Tier I & II",
                      language: "English",
                      pdfUrl: "https://drive.google.com/file/d/1UxPv_C1MUHqFzbJuqnGS_KQxs4FEEv0b/view",
                      officialPortalUrl: "https://ssc.gov.in",
                      notes: "Official SSC CHSL Quants Tier-I & Tier-II Syllabus PDF.",
                    })
                  }
                  className="px-3.5 py-1.5 rounded-xl font-black text-xs cursor-pointer transition hover:opacity-90"
                  style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
                >
                  Preview Syllabus PDF
                </button>
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="px-3 py-1.5 rounded-xl border text-xs font-extrabold cursor-pointer"
                    style={{ borderColor: "var(--g-accent)", color: "var(--g-accent)" }}
                  >
                    Show All Quants PDFs
                  </button>
                )}
              </div>
            </div>

            {/* Tier I & Tier II Exam Weightage Cards (Exact PDF match) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div
                className="rounded-xl border p-3.5 space-y-1"
                style={{ backgroundColor: "var(--g-accent-soft)", borderColor: "var(--g-accent)" }}
              >
                <div className="text-xs font-black uppercase" style={{ color: "var(--g-accent)" }}>
                  Tier-I (CBT Objective)
                </div>
                <div className="text-sm font-bold">
                  25 Questions &bull; 50 Marks (Negative Marking: 0.50 per wrong answer)
                </div>
              </div>
              <div
                className="rounded-xl border p-3.5 space-y-1"
                style={{ backgroundColor: "var(--g-card-alt)", borderColor: "var(--g-border)" }}
              >
                <div className="text-xs font-black uppercase" style={{ color: "var(--g-accent)" }}>
                  Tier-II (Session I — Module I)
                </div>
                <div className="text-sm font-bold">
                  30 Questions &bull; 90 Marks (Includes Statistics &amp; Probability)
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {[
                {
                  unit: "1. Number Systems",
                  key: "Number System",
                  lessonHref: "/quants/lesson-1-number-systems",
                  items:
                    "Computation of Whole Numbers, Decimals and Fractions, Relationship between numbers, Divisibility rules, Remainder theorem, HCF & LCM.",
                },
                {
                  unit: "2. Fundamental Arithmetical Operations",
                  key: "Arithmetic",
                  lessonHref: "/quants/lesson-2-fundamental-arithmetic",
                  items:
                    "Percentages, Ratio and Proportion, Square roots, Averages, Interest (Simple and Compound), Profit and Loss, Discount, Partnership Business, Mixture and Alligation, Time and Distance, Time and Work.",
                },
                {
                  unit: "3. Algebra",
                  key: "Algebra",
                  lessonHref: "/quants/lesson-3-algebra",
                  items:
                    "Basic algebraic identities of School Algebra and Elementary surds (simple problems) and Graphs of Linear Equations.",
                },
                {
                  unit: "4. Geometry",
                  key: "Geometry",
                  lessonHref: "/quants/lesson-4-geometry",
                  items:
                    "Familiarity with elementary geometric figures and facts: Triangle and its various kinds of centres, Congruence and similarity of triangles, Circle and its chords, tangents, angles subtended by chords of a circle, common tangents to two or more circles.",
                },
                {
                  unit: "5. Mensuration",
                  key: "Mensuration",
                  lessonHref: "/quants/lesson-5-mensuration",
                  items:
                    "Triangle, Quadrilaterals, Regular Polygons, Circle, Right Prism, Right Circular Cone, Right Circular Cylinder, Sphere, Hemispheres, Rectangular Parallelepiped, Regular Right Pyramid with triangular or square Base.",
                },
                {
                  unit: "6. Trigonometry",
                  key: "Trigonometry",
                  lessonHref: "/quants/lesson-6-trigonometry",
                  items:
                    "Trigonometric ratios, Complementary angles, Height and distances (simple problems only), Standard Identities like sin²θ + cos²θ = 1, etc.",
                },
                {
                  unit: "7. Statistical Charts (Data Interpretation)",
                  key: "Data Interpretation",
                  lessonHref: "/quants/lesson-7-statistical-charts",
                  items:
                    "Use of Tables and Graphs: Histogram, Frequency polygon, Bar-diagram, Pie-chart.",
                },
                {
                  unit: "8. Statistics & Probability (Tier-II)",
                  key: "Revision",
                  lessonHref: "/quants/lesson-8-pyq-mock-practice",
                  items:
                    "Use of Tables and Graphs, Measures of central tendency: Mean, Median, Mode, Standard Deviation, Variance, and calculation of simple probabilities.",
                },
              ].map((u) => (
                <div
                  key={u.unit}
                  className="rounded-xl border p-3.5 flex flex-col justify-between gap-3 transition"
                  style={{
                    backgroundColor: "var(--g-card-alt)",
                    borderColor: "var(--g-border)",
                  }}
                >
                  <div className="space-y-1.5">
                    <div className="font-black text-xs" style={{ color: "var(--g-accent)" }}>
                      {u.unit}
                    </div>
                    <p className="text-[11px] leading-relaxed" style={{ color: "var(--g-muted)" }}>
                      {u.items}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-2 border-t" style={{ borderColor: "var(--g-border)" }}>
                    <button
                      type="button"
                      onClick={() => setSearch(u.key)}
                      className="text-[11px] font-bold hover:underline cursor-pointer"
                      style={{ color: "var(--g-muted)" }}
                    >
                      Filter PDFs
                    </button>
                    <Link
                      href={u.lessonHref}
                      className="text-[11px] font-black hover:underline"
                      style={{ color: "var(--g-accent)" }}
                    >
                      Open Lesson →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section
            className="rounded-2xl border p-4 sm:p-5 space-y-3"
            style={{
              backgroundColor: "var(--g-card)",
              borderColor: "var(--g-accent)",
            }}
          >
            <div className="text-xs font-black uppercase tracking-wider" style={{ color: "var(--g-accent)" }}>
              SSC CHSL (10+2) — Dedicated Hub
            </div>
            <h2 className="text-base sm:text-lg font-black">
              Combined Higher Secondary Level (LDC / JSA / DEO)
            </h2>
            <p className="text-xs sm:text-sm" style={{ color: "var(--g-muted)" }}>
              Tier I: 100 Qs / 200 Marks (English, Quant, Reasoning, GA) • Tier II: Objective Sections + Skill / Typing Test (35 WPM English / 30 WPM Hindi).
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: "var(--g-muted)" }}>
                Subsections:
              </span>
              <Link
                href="/chsl/quants"
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl font-extrabold text-xs inline-flex items-center gap-1.5"
                style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
              >
                <span>📐 Quantitative Aptitude (Quants)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>
        )}

        {/* Upload Workflow Banner (Admin Only) */}
        {isAdminUser && (
          <section
            className="rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            style={{
              backgroundColor: "var(--g-accent-soft)",
              borderColor: "var(--g-accent)",
            }}
          >
            <div className="space-y-1">
              <div className="text-xs font-mono font-black uppercase" style={{ color: "var(--g-accent)" }}>
                PDF Storage: nextsem.ssc@gmail.com Google Drive (Rule #9)
              </div>
              <p className="text-sm sm:text-base font-bold">
                SSC CGL, CHSL, MTS, GD, CPO ke Syllabus, Notifications aur PYQ PDFs ko{" "}
                <strong>nextsem.ssc@gmail.com</strong> Google Drive (<code>SSC_by_NextSem</code>) par upload karein (
                <code>Anyone with link → Viewer</code>), phir <strong>+ Add PDF Link</strong> se yahan jodein!
              </p>
            </div>
            {customItems.length > 0 && (
              <button
                type="button"
                onClick={handleCopyJson}
                className="min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-2 shrink-0 cursor-pointer"
                style={{
                  backgroundColor: "var(--g-card)",
                  borderColor: "var(--g-border)",
                }}
              >
                <Copy className="w-4 h-4" />
                <span>{copiedJson ? "Copied JSON!" : `Export ${customItems.length} Added Items`}</span>
              </button>
            )}
          </section>
        )}

        {/* Search & Filters */}
        <section className="space-y-3">
          <div className="relative">
            <Search
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2"
              style={{ color: "var(--g-muted)" }}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search exam, syllabus, advertisement, or PYQ year (e.g. SSC CGL, UPSC, 2025)..."
              className="w-full min-h-[46px] pl-10 pr-4 rounded-xl border text-base outline-none"
              style={{
                backgroundColor: "var(--g-card)",
                borderColor: "var(--g-border)",
                color: "var(--g-text)",
              }}
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold cursor-pointer"
                style={{
                  backgroundColor: category === cat ? "var(--g-accent)" : "var(--g-card)",
                  borderColor: category === cat ? "var(--g-accent)" : "var(--g-border)",
                  color: category === cat ? "#0b0f17" : "var(--g-text)",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              {(["all", "syllabus", "advertisement", "pyq", "notes"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setResourceType(t)}
                  className="min-h-[40px] px-3 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: resourceType === t ? "var(--g-accent-soft)" : "var(--g-card-alt)",
                    borderColor: resourceType === t ? "var(--g-accent)" : "var(--g-border)",
                    color: resourceType === t ? "var(--g-accent)" : "var(--g-muted)",
                  }}
                >
                  {t === "all" ? <Briefcase className="w-3.5 h-3.5" /> : TYPE_META[t].icon}
                  <span>{t === "all" ? "All Types" : TYPE_META[t].label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                const next = viewMode === "grid" ? "list" : "grid";
                setViewMode(next);
                try {
                  localStorage.setItem(VIEW_MODE_KEY, next);
                } catch { }
              }}
              aria-label="Toggle Grid or List View"
              className="min-h-[40px] px-3.5 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
              style={{
                backgroundColor: "var(--g-card-alt)",
                borderColor: "var(--g-accent)",
                color: "var(--g-accent)",
              }}
            >
              {viewMode === "grid" ? <List className="w-4 h-4" /> : <LayoutGrid className="w-4 h-4" />}
              <span>{viewMode === "grid" ? "List View" : "Grid View"}</span>
            </button>
          </div>
        </section>

        {/* Resource Cards */}
        <section className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" : "flex flex-col gap-3"}>
          {filtered.map((item) => {
            const isCustom = item.id.startsWith("custom-");
            if (viewMode === "list") {
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  style={{
                    backgroundColor: "var(--g-card)",
                    borderColor: "var(--g-border)",
                  }}
                >
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="text-xs font-mono font-bold px-2 py-0.5 rounded-md inline-flex items-center gap-1"
                        style={{
                          backgroundColor: "var(--g-accent-soft)",
                          color: "var(--g-accent)",
                        }}
                      >
                        {TYPE_META[item.type].icon}
                        <span>{TYPE_META[item.type].label}</span>
                      </span>
                      <span className="text-xs font-bold" style={{ color: "var(--g-muted)" }}>
                        {item.category} • {item.yearOrCycle} • {item.language}
                      </span>
                    </div>
                    <h2 className="text-sm sm:text-base font-extrabold leading-snug">
                      {item.title}
                    </h2>
                    {item.notes && (
                      <p className="text-xs truncate" style={{ color: "var(--g-muted)" }}>
                        {item.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleCompleted(item.id)}
                      title="Mark completed"
                      className="min-h-[40px] px-2.5 py-2 rounded-xl border font-bold text-xs inline-flex items-center gap-1 cursor-pointer"
                      style={{
                        backgroundColor: completedIds.includes(item.id)
                          ? "var(--g-accent-soft)"
                          : "var(--g-card-alt)",
                        borderColor: completedIds.includes(item.id)
                          ? "var(--g-accent)"
                          : "var(--g-border)",
                        color: completedIds.includes(item.id)
                          ? "var(--g-accent)"
                          : "var(--g-muted)",
                      }}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{completedIds.includes(item.id) ? "Done" : "Mark"}</span>
                    </button>
                    {isPreviewableUrl(item.pdfUrl) && (
                      <button
                        type="button"
                        onClick={() => setPreviewItem(item)}
                        title="Preview PDF before opening"
                        className="min-h-[40px] px-3 py-2 rounded-xl border font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        style={{
                          backgroundColor: "var(--g-card-alt)",
                          borderColor: "var(--g-border)",
                          color: "var(--g-text)",
                        }}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </button>
                    )}
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-3.5 py-2 rounded-xl font-bold text-xs inline-flex items-center justify-center gap-1.5"
                      style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
                    >
                      <FolderOpen className="w-3.5 h-3.5" />
                      <span>Open PDF</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    {isAdminUser && /\/file\/d\/|\.pdf(\?|$)/i.test(item.pdfUrl) && (
                      <a
                        href={`nextsem-onenote://${encodeURIComponent(item.pdfUrl)}`}
                        title="Open PDF directly in OneNote Desktop for XP-Pen Deco-05"
                        className="min-h-[40px] px-3 py-2 rounded-xl border font-bold text-xs inline-flex items-center justify-center gap-1"
                        style={{
                          backgroundColor: "var(--g-card-alt)",
                          borderColor: "var(--g-accent)",
                          color: "var(--g-accent)",
                        }}
                      >
                        <span>✏️ OneNote</span>
                      </a>
                    )}
                    {isCustom && (
                      <button
                        type="button"
                        onClick={() => handleDeleteCustom(item.id)}
                        aria-label="Remove item"
                        className="min-w-[40px] min-h-[40px] rounded-xl border flex items-center justify-center cursor-pointer"
                        style={{ borderColor: "var(--g-border)", color: "#ef4444" }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </article>
              );
            }
            return (
              <article
                key={item.id}
                className="rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4"
                style={{
                  backgroundColor: "var(--g-card)",
                  borderColor: "var(--g-border)",
                }}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-mono font-bold px-2.5 py-1 rounded-md inline-flex items-center gap-1.5"
                      style={{
                        backgroundColor: "var(--g-accent-soft)",
                        color: "var(--g-accent)",
                      }}
                    >
                      {TYPE_META[item.type].icon}
                      <span>{TYPE_META[item.type].label}</span>
                    </span>
                    <span className="text-xs font-bold" style={{ color: "var(--g-muted)" }}>
                      {item.category} • {item.yearOrCycle}
                    </span>
                  </div>
                  <div className="text-xs font-semibold" style={{ color: "var(--g-muted)" }}>
                    {item.examName} • {item.language}
                  </div>
                  <h2 className="text-base sm:text-lg font-extrabold leading-snug">
                    {item.title}
                  </h2>
                  {item.notes && (
                    <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "var(--g-muted)" }}>
                      {item.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t" style={{ borderColor: "var(--g-border)" }}>
                  <button
                    type="button"
                    onClick={() => toggleCompleted(item.id)}
                    title="Mark completed"
                    className="min-h-[44px] px-3 py-2 rounded-xl border font-bold text-xs inline-flex items-center justify-center gap-1 cursor-pointer"
                    style={{
                      backgroundColor: completedIds.includes(item.id)
                        ? "var(--g-accent-soft)"
                        : "var(--g-card-alt)",
                      borderColor: completedIds.includes(item.id)
                        ? "var(--g-accent)"
                        : "var(--g-border)",
                      color: completedIds.includes(item.id)
                        ? "var(--g-accent)"
                        : "var(--g-muted)",
                    }}
                  >
                    <Check className="w-4 h-4" />
                    <span>{completedIds.includes(item.id) ? "Done" : "Mark"}</span>
                  </button>
                  {isPreviewableUrl(item.pdfUrl) && (
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      title="Preview PDF before opening"
                      className="min-h-[44px] px-3 py-2 rounded-xl border font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: "var(--g-card-alt)",
                        borderColor: "var(--g-border)",
                        color: "var(--g-text)",
                      }}
                    >
                      <Eye className="w-4 h-4" />
                      <span>Preview</span>
                    </button>
                  )}
                  <a
                    href={item.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-w-[130px] min-h-[44px] px-3.5 py-2 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2"
                    style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
                  >
                    <FolderOpen className="w-4 h-4" />
                    <span>Open PDF / Link</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  {isAdminUser && /\/file\/d\/|\.pdf(\?|$)/i.test(item.pdfUrl) && (
                    <a
                      href={`nextsem-onenote://${encodeURIComponent(item.pdfUrl)}`}
                      title="Open PDF directly in OneNote Desktop for XP-Pen Deco-05"
                      className="min-h-[44px] px-3 py-2 rounded-xl border font-bold text-xs inline-flex items-center justify-center gap-1.5"
                      style={{
                        backgroundColor: "var(--g-card-alt)",
                        borderColor: "var(--g-accent)",
                        color: "var(--g-accent)",
                      }}
                    >
                      <span>✏️ OneNote</span>
                    </a>
                  )}
                  {isCustom && (
                    <button
                      type="button"
                      onClick={() => handleDeleteCustom(item.id)}
                      aria-label="Remove item"
                      className="min-w-[44px] min-h-[44px] rounded-xl border flex items-center justify-center cursor-pointer"
                      style={{ borderColor: "var(--g-border)", color: "#ef4444" }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      </main>
      </div>

      <footer
        data-ssc-focus-hide
        className="border-t py-6 px-4 text-xs sm:text-sm"
        style={{ borderColor: "var(--g-border)", backgroundColor: "var(--g-card)" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span style={{ color: "var(--g-muted)" }}>
            NextSem Academy • Govt Exams Hub (`govt.nextsem.online`) • Er. Manoj Kumar
          </span>
          <nav className="flex flex-wrap items-center gap-4 font-semibold">
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </footer>

      {/* Add Resource Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <form
            onSubmit={handleAdd}
            className="w-full max-w-lg rounded-2xl border p-5 sm:p-6 space-y-4"
            style={{
              backgroundColor: "var(--g-card)",
              borderColor: "var(--g-border)",
            }}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black">Add Exam PDF (Drive / Official URL)</h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="text-xs font-bold space-y-1">
                <span>Exam</span>
                <select
                  value={examId}
                  onChange={(e) => setExamId(e.target.value)}
                  className="w-full min-h-[44px] px-3 rounded-xl border text-sm"
                  style={{
                    backgroundColor: "var(--g-card-alt)",
                    borderColor: "var(--g-border)",
                    color: "var(--g-text)",
                  }}
                >
                  {GOVT_EXAMS.map((ex) => (
                    <option key={ex.id} value={ex.id}>
                      {ex.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-xs font-bold space-y-1">
                <span>Document Type</span>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as ResourceType)}
                  className="w-full min-h-[44px] px-3 rounded-xl border text-sm"
                  style={{
                    backgroundColor: "var(--g-card-alt)",
                    borderColor: "var(--g-border)",
                    color: "var(--g-text)",
                  }}
                >
                  <option value="syllabus">Syllabus</option>
                  <option value="advertisement">Advertisement / Notification</option>
                  <option value="pyq">Previous Year Question Paper (PYQ)</option>
                  <option value="notes">Books & Notes</option>
                </select>
              </label>
            </div>

            <label className="block text-xs font-bold space-y-1">
              <span>Document Title</span>
              <input
                required
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. SSC CGL 2025 Tier-1 Shift 1 Official Paper"
                className="w-full min-h-[44px] px-3 rounded-xl border text-base"
                style={{
                  backgroundColor: "var(--g-card-alt)",
                  borderColor: "var(--g-border)",
                  color: "var(--g-text)",
                }}
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="text-xs font-bold space-y-1">
                <span>Year / Cycle</span>
                <input
                  type="text"
                  value={newYear}
                  onChange={(e) => setNewYear(e.target.value)}
                  className="w-full min-h-[44px] px-3 rounded-xl border text-base"
                  style={{
                    backgroundColor: "var(--g-card-alt)",
                    borderColor: "var(--g-border)",
                    color: "var(--g-text)",
                  }}
                />
              </label>
              <label className="text-xs font-bold space-y-1">
                <span>Language</span>
                <select
                  value={newLang}
                  onChange={(e) => setNewLang(e.target.value as "English" | "Hindi" | "Bilingual")}
                  className="w-full min-h-[44px] px-3 rounded-xl border text-sm"
                  style={{
                    backgroundColor: "var(--g-card-alt)",
                    borderColor: "var(--g-border)",
                    color: "var(--g-text)",
                  }}
                >
                  <option value="Bilingual">Bilingual</option>
                  <option value="English">English</option>
                  <option value="Hindi">Hindi</option>
                </select>
              </label>
            </div>

            <label className="block text-xs font-bold space-y-1">
              <span>Google Drive / Official PDF URL</span>
              <input
                required
                type="url"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://drive.google.com/file/d/.../view"
                className="w-full min-h-[44px] px-3 rounded-xl border text-base"
                style={{
                  backgroundColor: "var(--g-card-alt)",
                  borderColor: "var(--g-border)",
                  color: "var(--g-text)",
                }}
              />
            </label>

            <label className="block text-xs font-bold space-y-1">
              <span>Short Notes (optional)</span>
              <input
                type="text"
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                placeholder="e.g. Answer key included on last 2 pages"
                className="w-full min-h-[44px] px-3 rounded-xl border text-base"
                style={{
                  backgroundColor: "var(--g-card-alt)",
                  borderColor: "var(--g-border)",
                  color: "var(--g-text)",
                }}
              />
            </label>

            <button
              type="submit"
              className="w-full min-h-[46px] rounded-xl font-black text-sm cursor-pointer"
              style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
            >
              Save to Portal
            </button>
          </form>
        </div>
      )}

      {/* PDF Preview Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="w-full max-w-5xl h-[88vh] rounded-2xl border flex flex-col overflow-hidden shadow-2xl"
            style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2"
              style={{ borderColor: "var(--g-border)", backgroundColor: "var(--g-card-alt)" }}
            >
              <div className="min-w-0">
                <div className="text-xs font-bold" style={{ color: "var(--g-accent)" }}>
                  {previewItem.category} • {TYPE_META[previewItem.type].label}
                </div>
                <h3 className="text-sm sm:text-base font-black truncate">{previewItem.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                {isAdminUser && /\/file\/d\/|\.pdf(\?|$)/i.test(previewItem.pdfUrl) && (
                  <a
                    href={`nextsem-onenote://${encodeURIComponent(previewItem.pdfUrl)}`}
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
                <a
                  href={previewItem.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-3.5 py-1.5 rounded-xl font-bold text-xs inline-flex items-center gap-1.5"
                  style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
                >
                  <span>Open Full</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close PDF preview"
                  className="min-w-[38px] min-h-[38px] rounded-xl border flex items-center justify-center cursor-pointer"
                  style={{ borderColor: "var(--g-border)", color: "var(--g-text)" }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              src={getPdfPreviewUrl(previewItem.pdfUrl)}
              title={previewItem.title}
              className="flex-1 w-full border-0 bg-white"
              allow="autoplay"
            />
          </div>
        </div>
      )}
    </div>
  );
}
