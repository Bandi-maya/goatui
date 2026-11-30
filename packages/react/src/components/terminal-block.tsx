"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TerminalBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Raw terminal output; ANSI SGR color codes are converted to theme-token spans. */
  output?: string;
  /** Title in the window bar. */
  title?: string;
  /** Prompt line appended at the end; omit to hide. */
  prompt?: string;
}

/** ANSI SGR color codes mapped to theme tokens (no palette colors). */
const SGR_TONE: Record<number, string> = {
  30: "text-muted-foreground",
  31: "text-destructive",
  32: "text-success",
  33: "text-warning",
  34: "text-primary",
  35: "text-accent-foreground",
  36: "text-primary",
  37: "text-foreground",
  90: "text-muted-foreground",
  91: "text-destructive",
  92: "text-success",
  93: "text-warning",
  94: "text-primary",
  95: "text-accent-foreground",
  96: "text-primary",
  97: "text-foreground",
};

interface Span {
  text: string;
  tone?: string;
  bold?: boolean;
}

/** Parse raw output into token-colored spans. Non-SGR escapes are stripped. */
export function parseAnsi(output: string): Span[] {
  const clean = output.replace(/\x1b\[(?![0-9;]*m)[0-9;?]*[A-Za-z]/g, "");
  const spans: Span[] = [];
  let tone: string | undefined;
  let bold = false;
  for (const part of clean.split(/(\x1b\[[0-9;]*m)/)) {
    const m = /^\x1b\[([0-9;]*)m$/.exec(part);
    if (m) {
      for (const code of (m[1] || "0").split(";").map(Number)) {
        if (code === 0) {
          tone = undefined;
          bold = false;
        } else if (code === 1) bold = true;
        else if (SGR_TONE[code]) tone = SGR_TONE[code];
      }
    } else if (part) spans.push({ text: part, tone, bold });
  }
  return spans;
}

const DEMO_OUTPUT = "\x1b[32m✓\x1b[0m built 128 modules in \x1b[1m1.42s\x1b[0m\n\x1b[33mwarn\x1b[0m deprecated flag --legacy\n\x1b[31merror\x1b[0m unused import in src/index.ts";

/** Terminal output block that renders ANSI colors as theme tokens. */
export const TerminalBlock = React.forwardRef<HTMLDivElement, TerminalBlockProps>(function TerminalBlock(
  { className, output = DEMO_OUTPUT, title = "Terminal", prompt, ...props }, ref
) {
  const spans = parseAnsi(output);
  return (
    <div ref={ref} className={cn("w-full overflow-hidden rounded-xl border border-border bg-sidebar text-sidebar-foreground", className)} {...props}>
      <div className="flex items-center gap-1.5 border-b border-border/40 px-3 py-2">
        <i className="size-2.5 rounded-full bg-destructive/70" />
        <i className="size-2.5 rounded-full bg-warning/70" />
        <i className="size-2.5 rounded-full bg-success/70" />
        <span className="ml-2 font-mono text-[11px] text-muted-foreground">{title}</span>
      </div>
      <pre className="overflow-x-auto whitespace-pre-wrap break-words px-3 py-2 font-mono text-[12px] leading-relaxed">
        {spans.map((s, i) => (
          <span key={i} className={cn(s.tone, s.bold && "font-bold")}>
            {s.text}
          </span>
        ))}
        {prompt !== undefined && (
          <span className="text-muted-foreground">
            {"\n"}
            {prompt} <span className="animate-pulse motion-reduce:animate-none">▍</span>
          </span>
        )}
      </pre>
    </div>
  );
});
