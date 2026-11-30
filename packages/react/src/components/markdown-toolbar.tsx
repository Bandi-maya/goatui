"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { type LoaderBaseProps } from "../lib/loader-utils";

export type MarkdownAction = "bold" | "italic" | "code" | "link" | "quote" | "list";

export interface MarkdownToolbarProps extends Omit<LoaderBaseProps, "children" | "onToggle" | "onChange"> {
  /** Markdown text. */
  value: string;
  /** Called with the next text. */
  onValueChange: (next: string) => void;
  /** Placeholder for the textarea. */
  placeholder?: string;
  /** Visible rows. */
  rows?: number;
}

const ACTIONS: Array<{ key: MarkdownAction; label: string; glyph: React.ReactNode }> = [
  { key: "bold", label: "Bold", glyph: <b>B</b> },
  { key: "italic", label: "Italic", glyph: <i>I</i> },
  { key: "code", label: "Code", glyph: <code>{"</>"}</code> },
  { key: "link", label: "Link", glyph: <span aria-hidden="true">{"\u2197"}</span> },
  { key: "quote", label: "Quote", glyph: <span aria-hidden="true">{"\u201D"}</span> },
  { key: "list", label: "List", glyph: <span aria-hidden="true">{"\u2022"}</span> },
];

/** Apply a markdown action to a text range. Returns the new text and selection. */
export function applyMarkdown(text: string, start: number, end: number, action: MarkdownAction) {
  const sel = text.slice(start, end);
  const wrap = (a: string, b: string, ph: string) => {
    const inner = sel || ph;
    const next = text.slice(0, start) + a + inner + b + text.slice(end);
    return { text: next, start: start + a.length, end: start + a.length + inner.length };
  };
  const prefix = (p: string, ph: string) => {
    const inner = (sel || ph).split("\n").map((l) => p + l).join("\n");
    return { text: text.slice(0, start) + inner + text.slice(end), start, end: start + inner.length };
  };
  switch (action) {
    case "bold": return wrap("**", "**", "bold");
    case "italic": return wrap("_", "_", "italic");
    case "code": return wrap("`", "`", "code");
    case "link": {
      const r = wrap("[", "](https://)", "link text");
      return r;
    }
    case "quote": return prefix("> ", "quote");
    default: return prefix("- ", "item");
  }
}

/** Textarea with a markdown toolbar that wraps the selection. Ctrl or Cmd with B and I work too. */
export const MarkdownToolbar = React.forwardRef<HTMLDivElement, MarkdownToolbarProps>(
  ({ value, onValueChange, placeholder = "Write in markdown", rows = 5, className, ...props }, ref) => {
    const ta = React.useRef<HTMLTextAreaElement>(null);
    const run = (action: MarkdownAction) => {
      const el = ta.current;
      if (!el) return;
      const r = applyMarkdown(value, el.selectionStart, el.selectionEnd, action);
      onValueChange(r.text);
      requestAnimationFrame(() => {
        el.focus();
        el.setSelectionRange(r.start, r.end);
      });
    };
    return (
      <div ref={ref} className={cn("box-border w-full max-w-md overflow-hidden rounded-xl border border-border bg-card focus-within:ring-2 focus-within:ring-ring", className)} {...props}>
        <div role="toolbar" aria-label="Markdown formatting" className="flex gap-0.5 border-b border-border bg-muted/40 p-1">
          {ACTIONS.map((a) => (
            <button
              key={a.key}
              type="button"
              aria-label={a.label}
              onClick={() => run(a.key)}
              className="grid size-8 appearance-none place-items-center rounded-md border-0 bg-transparent p-0 text-xs font-semibold text-muted-foreground outline-none transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              {a.glyph}
            </button>
          ))}
        </div>
        <textarea
          ref={ta}
          value={value}
          rows={rows}
          placeholder={placeholder}
          aria-label="Markdown text"
          onChange={(e) => onValueChange(e.target.value)}
          onKeyDown={(e) => {
            if (!(e.metaKey || e.ctrlKey)) return;
            if (e.key === "b") { e.preventDefault(); run("bold"); }
            else if (e.key === "i") { e.preventDefault(); run("italic"); }
          }}
          className="box-border block w-full resize-y appearance-none border-0 bg-transparent p-3 font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground"
        />
      </div>
    );
  }
);
MarkdownToolbar.displayName = "MarkdownToolbar";
