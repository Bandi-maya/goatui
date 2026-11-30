"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CodeSnippet {
  /** Tab label, e.g. "TSX". */
  label: string;
  code: string;
}

export interface CodeSnippetCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  snippets: readonly CodeSnippet[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  copyLabel?: string;
  copiedLabel?: string;
}

/** A code viewer with language tabs, line numbers and a copy button. */
const CodeSnippetCard = React.forwardRef<HTMLDivElement, CodeSnippetCardProps>(
  ({ snippets, index, defaultIndex = 0, onIndexChange, copyLabel = "Copy", copiedLabel = "Copied", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultIndex);
    const idx = index ?? inner;
    const [copied, setCopied] = React.useState(false);
    const cur = snippets[idx];
    if (!cur) return null;
    const lines = cur.code.split("\n");
    const copy = async () => {
      try {
        await navigator.clipboard.writeText(cur.code);
      } catch {
        /* clipboard may be blocked */
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    };
    return (
      <div ref={ref} className={cn("w-full max-w-md overflow-hidden rounded-xl border border-border bg-card shadow-sm", className)} {...props}>
        <header className="flex items-center gap-2 border-b border-border px-3 py-1.5">
          <span aria-hidden="true" className="flex gap-1">
            <i className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
            <i className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
            <i className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          </span>
          <div role="tablist" className="flex gap-1">
            {snippets.map((s, i) => (
              <button
                key={s.label}
                type="button"
                role="tab"
                aria-selected={idx === i}
                onClick={() => {
                  if (index === undefined) setInner(i);
                  onIndexChange?.(i);
                }}
                className={cn(
                  "flex h-11 items-center rounded-md px-2.5 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  idx === i ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={copy}
            className={cn(
              "ml-auto flex h-11 items-center gap-1 rounded-md px-2.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              copied ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {copied ? (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
            ) : (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
            )}
            {copied ? copiedLabel : copyLabel}
          </button>
        </header>
        <pre aria-label={cur.label + " code sample"} className="overflow-x-auto p-3 text-[11px] leading-relaxed">
          {lines.map((ln, i) => (
            <div key={i} className="flex gap-3">
              <span aria-hidden="true" className="w-4 shrink-0 select-none text-right tabular-nums text-muted-foreground/50">{i + 1}</span>
              <code className="font-mono text-foreground">{ln || " "}</code>
            </div>
          ))}
        </pre>
      </div>
    );
  }
);
CodeSnippetCard.displayName = "CodeSnippetCard";

export { CodeSnippetCard };
