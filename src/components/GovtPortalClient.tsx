"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Briefcase,
  Coffee,
  Copy,
  ExternalLink,
  FileText,
  FolderOpen,
  Megaphone,
  Moon,
  Plus,
  Search,
  ScrollText,
  Sun,
  Trash2,
  X,
} from "lucide-react";
import {
  GOVT_EXAMS,
  INITIAL_GOVT_RESOURCES,
  type GovtResourceItem,
  type ResourceType,
} from "@/data/govtExamsData";

type ThemeMode = "light" | "dark" | "coffee";

const STORAGE_KEY = "nextsem_govt_custom_resources_v1";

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

export default function GovtPortalClient() {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [resourceType, setResourceType] = useState<"all" | ResourceType>("all");
  const [search, setSearch] = useState("");
  const [customItems, setCustomItems] = useState<GovtResourceItem[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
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
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setCustomItems(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const allResources = useMemo(
    () => [...customItems, ...INITIAL_GOVT_RESOURCES],
    [customItems]
  );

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

  return (
    <div
      style={{
        ...THEME_STYLES[theme],
        backgroundColor: "var(--g-bg)",
        color: "var(--g-text)",
      }}
      className="min-h-screen flex flex-col transition-colors"
    >
      {/* Top Navbar */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur"
        style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
      >
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm border-2"
              style={{
                backgroundColor: "#0f172a",
                color: "#34d399",
                borderColor: "#10b981",
              }}
            >
              NS
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-black leading-tight">
                SSC Exams Hub
              </h1>
              <p className="text-xs font-semibold" style={{ color: "var(--g-muted)" }}>
                ssc.nextsem.online • Syllabus • Notifications • PYQs
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Theme Switcher */}
            <div
              className="inline-flex rounded-xl border p-1 gap-1"
              style={{ borderColor: "var(--g-border)", backgroundColor: "var(--g-card-alt)" }}
            >
              {(
                [
                  ["light", <Sun key="s" className="w-4 h-4" />],
                  ["dark", <Moon key="m" className="w-4 h-4" />],
                  ["coffee", <Coffee key="c" className="w-4 h-4" />],
                ] as const
              ).map(([mode, icon]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTheme(mode)}
                  aria-label={`Switch to ${mode} theme`}
                  className="min-w-[38px] min-h-[38px] px-2.5 rounded-lg flex items-center justify-center text-xs font-bold capitalize cursor-pointer"
                  style={{
                    backgroundColor: theme === mode ? "var(--g-accent)" : "transparent",
                    color: theme === mode ? "#0b0f17" : "var(--g-muted)",
                  }}
                >
                  {icon}
                </button>
              ))}
            </div>

            <Link
              href="/timetable"
              className="min-h-[44px] px-3.5 py-2 rounded-xl border font-bold text-sm inline-flex items-center gap-2"
              style={{
                backgroundColor: "var(--g-card-alt)",
                borderColor: "var(--g-border)",
                color: "var(--g-text)",
              }}
            >
              <span>Daily Timetable</span>
            </Link>

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="min-h-[44px] px-4 py-2 rounded-xl font-extrabold text-sm inline-flex items-center gap-2 cursor-pointer"
              style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
            >
              <Plus className="w-4 h-4" />
              <span>Add PDF Link</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-6">
        {/* Upload Workflow Banner */}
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
              SSC CGL, CHSL, MTS, GD, CPO ke Syllabus, Notifications aur PYQ PDFs ko **`nextsem.ssc@gmail.com`** Google Drive (`SSC_by_NextSem`) par upload karein (`Anyone with link → Viewer`), phir{" "}
              <strong>+ Add PDF Link</strong> se yahan jodein!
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
        </section>

        {/* Resource Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const isCustom = item.id.startsWith("custom-");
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

                <div className="flex items-center gap-2 pt-2 border-t" style={{ borderColor: "var(--g-border)" }}>
                  <a
                    href={item.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2"
                    style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
                  >
                    <FolderOpen className="w-4 h-4" />
                    <span>Open PDF / Link</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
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

      {/* Footer */}
      <footer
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
    </div>
  );
}
