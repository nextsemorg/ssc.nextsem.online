"use client";

import React, { useEffect, useState } from "react";
import { Maximize2, Minimize2 } from "lucide-react";

function applyFocusDom(active: boolean) {
  document.documentElement.classList.toggle("lesson-focus-mode", active);
  const selectors = [
    "#nextsem-unified-topbar",
    "body > header",
    "body > footer",
    'nav[aria-label="Bottom Navigation"]',
    "[data-ssc-focus-hide]",
  ];
  for (const sel of selectors) {
    document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
      el.style.display = active ? "none" : "";
    });
  }
}

export default function LessonFocusToggle() {
  const [isFocus, setIsFocus] = useState(true);

  useEffect(() => {
    applyFocusDom(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && document.documentElement.classList.contains("lesson-focus-mode")) {
        setIsFocus(false);
        applyFocusDom(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      applyFocusDom(false);
    };
  }, []);

  const toggleFocus = () => {
    const next = !isFocus;
    setIsFocus(next);
    applyFocusDom(next);
  };

  return (
    <button
      type="button"
      onClick={toggleFocus}
      title={isFocus ? "Show App Navigation (Esc)" : "Focus Mode — Hide Top Bar & Show Only Content"}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black whitespace-nowrap transition-all duration-300 cursor-pointer border ${
        isFocus
          ? "bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/25"
          : "bg-slate-900/80 border-slate-700 text-slate-200 hover:border-amber-400/60 hover:text-amber-300"
      }`}
    >
      {isFocus ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
      <span>{isFocus ? "Exit Focus" : "Focus Mode"}</span>
    </button>
  );
}
