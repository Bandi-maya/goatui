"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LyricLine { time: number; text: string }
export interface LyricsViewProps extends React.HTMLAttributes<HTMLDivElement> {
  lines: readonly LyricLine[];
  /** Current time in seconds. */
  position: number;
  onLineSelect?: (time: number) => void;
}

/** Time-synced lyrics. The current line is large and solid, others fade, and the list scrolls to keep it centred. Pressing a line seeks. */
const LyricsView = React.forwardRef<HTMLDivElement, LyricsViewProps>(({ lines, position, onLineSelect, className, ...props }, ref) => {
  let cur = -1; lines.forEach((l, i) => { if (position >= l.time) cur = i; });
  const box = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const el = box.current?.querySelector<HTMLElement>("[aria-current=true]"), c = box.current;
    if (el && c) c.scrollTo?.({ top: el.offsetTop - c.clientHeight / 2 + el.clientHeight / 2, behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [cur]);
  return (
    <div ref={(n) => { (box as React.MutableRefObject<HTMLDivElement | null>).current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} className={cn("h-64 overflow-y-auto rounded-md border border-border bg-card p-4", className)} {...props}>
      <ol className="space-y-3 py-24">{lines.map((l, i) => (
        <li key={i} aria-current={i === cur ? "true" : undefined}><button type="button" onClick={() => onLineSelect?.(l.time)} className={cn("w-full rounded-md text-left transition-[font-size,opacity] duration-200 ease-out motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", i === cur ? "text-xl font-semibold text-foreground" : "text-base text-muted-foreground opacity-70 hover:opacity-100")}>{l.text}</button></li>))}</ol>
    </div>
  );
});
LyricsView.displayName = "LyricsView";

export { LyricsView };
