"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLink, Eye, FileText, FolderOpen, Search, X } from "lucide-react";
import SscPageShell from "@/components/SscPageShell";
import { PYQ_ARCHIVE_ITEMS, type PyqArchiveItem } from "@/data/pyqArchiveData";

const EXAM_TABS = ["All", "SSC CGL", "SSC CHSL", "SSC CPO", "SSC MTS", "SSC GD", "SSC Steno"] as const;

function isDriveFile(url: string) {
  return /drive\.google\.com\/file\/d\//i.test(url);
}

function getPreviewUrl(url: string) {
  const m = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  return m ? `https://drive.google.com/file/d/${m[1]}/preview` : url;
}

export default function PyqArchiveClient() {
  const [examTab, setExamTab] = useState<(typeof EXAM_TABS)[number]>("All");
  const [search, setSearch] = useState("");
  const [previewItem, setPreviewItem] = useState<PyqArchiveItem | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PYQ_ARCHIVE_ITEMS.filter((item) => {
      if (examTab !== "All" && item.exam !== examTab) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.shiftOrTopic.toLowerCase().includes(q) ||
        item.year.toLowerCase().includes(q)
      );
    });
  }, [examTab, search]);

  return (
    <SscPageShell sectionLabel="SSC PYQs • Shift-Wise Archive">
      <div className="space-y-6">
        {/* Hero */}
        <div className="space-y-2">
          <div className="text-xs font-black uppercase tracking-wider" style={{ color: "var(--g-accent)" }}>
            100% Hosted on NextSem Google Drive &bull; Zero External Redirects
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            SSC Previous Year Question Papers (PDF Archive)
          </h1>
          <p data-ssc-focus-hide className="text-sm font-medium" style={{ color: "var(--g-muted)" }}>
            Shift-wise &amp; year-wise SSC CGL, CHSL, CPO, MTS, GD &amp; Steno question papers — preview or download directly from our Google Drive.
          </p>
        </div>

        {/* Exam Tabs + Search */}
        <div
          className="rounded-2xl border p-4 space-y-3"
          style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {EXAM_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setExamTab(tab)}
                  className="px-3 py-1.5 rounded-xl border text-xs font-black cursor-pointer transition"
                  style={{
                    backgroundColor: examTab === tab ? "var(--g-accent)" : "var(--g-card-alt)",
                    borderColor: examTab === tab ? "var(--g-accent)" : "var(--g-border)",
                    color: examTab === tab ? "#0b0f17" : "var(--g-muted)",
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--g-muted)" }} />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search year, shift, topic..."
                className="w-full min-h-[38px] pl-9 pr-3 rounded-xl border text-xs font-medium"
                style={{
                  backgroundColor: "var(--g-card-alt)",
                  borderColor: "var(--g-border)",
                  color: "var(--g-text)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Structured Table (Adda247-style Clean Shift-Wise Table, 100% Our Drive Links) */}
        <div
          className="rounded-2xl border overflow-hidden shadow-lg"
          style={{ backgroundColor: "var(--g-card)", borderColor: "var(--g-border)" }}
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr
                  className="border-b text-[11px] font-black uppercase tracking-wider"
                  style={{ backgroundColor: "var(--g-card-alt)", borderColor: "var(--g-border)", color: "var(--g-accent)" }}
                >
                  <th className="py-3.5 px-4">Exam</th>
                  <th className="py-3.5 px-4">Year</th>
                  <th className="py-3.5 px-4">Question Paper / Shift Details</th>
                  <th className="py-3.5 px-4">Language</th>
                  <th className="py-3.5 px-4 text-right">Drive PDF Action</th>
                </tr>
              </thead>
              <tbody className="divide-y text-xs sm:text-sm" style={{ borderColor: "var(--g-border)" }}>
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:opacity-95 transition" style={{ borderColor: "var(--g-border)" }}>
                    <td className="py-3.5 px-4 font-black whitespace-nowrap" style={{ color: "var(--g-accent)" }}>
                      {item.exam}
                    </td>
                    <td className="py-3.5 px-4 font-bold whitespace-nowrap">{item.year}</td>
                    <td className="py-3.5 px-4">
                      <div className="font-extrabold flex items-center gap-2">
                        <FileText className="w-4 h-4 shrink-0" style={{ color: "var(--g-accent)" }} />
                        <span>{item.title}</span>
                      </div>
                      <div className="text-[11px] mt-0.5" style={{ color: "var(--g-muted)" }}>
                        {item.shiftOrTopic} {item.size ? `• ${item.size}` : ""}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap font-semibold" style={{ color: "var(--g-muted)" }}>
                      {item.language}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        {isDriveFile(item.driveUrl) && (
                          <button
                            type="button"
                            onClick={() => setPreviewItem(item)}
                            className="px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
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
                          href={item.driveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 rounded-xl text-xs font-black inline-flex items-center gap-1.5"
                          style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
                        >
                          <FolderOpen className="w-3.5 h-3.5" />
                          <span>{isDriveFile(item.driveUrl) ? "Download PDF" : "Open Folder"}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-sm font-semibold" style={{ color: "var(--g-muted)" }}>
                      No papers matched this filter yet. Check the All tab or{" "}
                      <Link href="/hub" className="underline" style={{ color: "var(--g-accent)" }}>
                        All PDFs Hub
                      </Link>.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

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
              <h3 className="text-sm sm:text-base font-black truncate">{previewItem.title}</h3>
              <div className="flex items-center gap-2">
                <a
                  href={previewItem.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-3.5 py-1.5 rounded-xl font-bold text-xs inline-flex items-center gap-1.5"
                  style={{ backgroundColor: "var(--g-accent)", color: "#0b0f17" }}
                >
                  <span>Open Full Drive PDF</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="min-w-[38px] min-h-[38px] rounded-xl border flex items-center justify-center cursor-pointer"
                  style={{ borderColor: "var(--g-border)", color: "var(--g-text)" }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              src={getPreviewUrl(previewItem.driveUrl)}
              title={previewItem.title}
              className="flex-1 w-full border-0 bg-white"
              allow="autoplay"
            />
          </div>
        </div>
      )}
    </SscPageShell>
  );
}
