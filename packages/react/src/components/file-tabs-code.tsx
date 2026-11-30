"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CodeFile { name: string; code: string; /** 1-based line numbers to highlight. */ highlight?: number[] }
export interface FileTabsCodeProps extends React.HTMLAttributes<HTMLDivElement> {
  files: CodeFile[];
  /** Called after the code is copied. */
  onCopied?: (file: string) => void;
}

/** A code block with one tab per file, line numbers, highlighted lines and a Copy button that copies the active file and says "Copied". Long lines scroll inside the block, never the page. */
const FileTabsCode = React.forwardRef<HTMLDivElement, FileTabsCodeProps>(({ files, onCopied, className, ...props }, ref) => {
  const [i, setI] = React.useState(0);
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const id = React.useId();
  const tabs = React.useRef<(HTMLButtonElement | null)[]>([]);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const f = files[Math.min(i, files.length - 1)];
  const copy = async () => {
    try { await navigator.clipboard?.writeText(f.code); } catch { /* clipboard blocked: still show nothing */ return; }
    setCopied(true); onCopied?.(f.name); clearTimeout(timer.current); timer.current = setTimeout(() => setCopied(false), 1500);
  };
  const key = (e: React.KeyboardEvent, n: number) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; e.preventDefault(); const t = (n + d + files.length) % files.length; setI(t); setCopied(false); tabs.current[t]?.focus(); };
  if (!f) return null;
  const lines = f.code.replace(/\n$/, "").split("\n");
  return (
    <div ref={ref} className={cn("w-[40rem] max-w-full overflow-hidden rounded-2xl border border-border bg-card", className)} {...props}>
      <div className="flex items-center justify-between gap-2 border-b border-border pl-2 pr-1">
        <div role="tablist" aria-label="Files" className="flex min-w-0 gap-1 overflow-x-auto">
          {files.map((x, n) => <button key={x.name} ref={(el) => { tabs.current[n] = el; }} type="button" role="tab" id={id + n} aria-selected={n === i} aria-controls={id + "p"} tabIndex={n === i ? 0 : -1} onKeyDown={(e) => key(e, n)} onClick={() => { setI(n); setCopied(false); }} className={cn("inline-flex h-11 shrink-0 items-center rounded-full px-3 font-mono text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", n === i ? "bg-muted font-semibold text-foreground" : "text-muted-foreground [@media(hover:hover)]:hover:text-foreground")}>{x.name}</button>)}
        </div>
        <button type="button" onClick={copy} className="inline-flex h-11 shrink-0 items-center rounded-full px-4 text-xs font-medium text-foreground transition-transform duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">{copied ? "Copied" : "Copy"}</button>
      </div>
      <div id={id + "p"} role="tabpanel" aria-labelledby={id + i} tabIndex={0} className="max-h-80 overflow-auto py-2 font-mono text-xs leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
        <code className="block w-max min-w-full">
          {lines.map((l, n) => <span key={n} className={cn("flex", f.highlight?.includes(n + 1) && "bg-amber-400/15")}><span aria-hidden className="w-10 shrink-0 select-none pr-3 text-right tabular-nums text-muted-foreground/70">{n + 1}</span><span className="whitespace-pre pr-4 text-foreground">{l || " "}</span></span>)}
        </code>
      </div>
      <span role="status" className="sr-only">{copied ? "Copied " + f.name : ""}</span>
    </div>
  );
});
FileTabsCode.displayName = "FileTabsCode";
export { FileTabsCode };
