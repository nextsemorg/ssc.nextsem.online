"use client";

import React, { useMemo } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders mixed prose and LaTeX math ($...$ inline, $$...$$ display) using KaTeX.
 */
export default function MathText({ text, className = "" }: MathTextProps) {
  const normalizedText = useMemo(() => text.replace(/\\n(?![a-zA-Z])/g, "\n"), [text]);

  const parts = useMemo(() => {
    const tokens: { kind: "text" | "inline" | "display"; value: string }[] = [];
    const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
    let last = 0;
    let m: RegExpExecArray | null;
    while ((m = re.exec(normalizedText)) !== null) {
      if (m.index > last) {
        tokens.push({ kind: "text", value: normalizedText.slice(last, m.index) });
      }
      if (m[1] !== undefined) {
        tokens.push({ kind: "display", value: m[1] });
      } else if (m[2] !== undefined) {
        tokens.push({ kind: "inline", value: m[2] });
      }
      last = m.index + m[0].length;
    }
    if (last < normalizedText.length) {
      tokens.push({ kind: "text", value: normalizedText.slice(last) });
    }
    return tokens;
  }, [normalizedText]);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.kind === "text") {
          const lines = part.value.split("\n");
          return (
            <React.Fragment key={idx}>
              {lines.map((line, lIdx) => (
                <React.Fragment key={lIdx}>
                  {lIdx > 0 && <br />}
                  {line}
                </React.Fragment>
              ))}
            </React.Fragment>
          );
        }
        const displayMode = part.kind === "display";
        try {
          const html = katex.renderToString(part.value, {
            displayMode,
            throwOnError: false,
            strict: false,
          });
          return (
            <span
              key={idx}
              className={displayMode ? "block my-2 max-w-full whitespace-normal break-words" : "inline-block align-middle mx-0.5"}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        } catch {
          return <React.Fragment key={idx}>{part.value}</React.Fragment>;
        }
      })}
    </span>
  );
}
