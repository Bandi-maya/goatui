"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TranscriptLineProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Start time in seconds. */
  time: number;
  speaker?: string;
  text: string;
  /** The line being spoken now. */
  active?: boolean;
  /** Search words to mark in the text. */
  highlight?: string;
  onSeek?: (time: number) => void;
}

const stamp = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** One line of a transcript. The active line has a heavier left bar and bold text with the words Now speaking for screen readers, and search matches are marked with an underline, not only colour. A press seeks to the line. */
const TranscriptLine = React.forwardRef<HTMLButtonElement, TranscriptLineProps>(({ time, speaker, text, active = false, highlight, onSeek, className, type = "button", ...props }, ref) => {
  const parts = highlight?.trim() ? text.split(new RegExp(`(${esc(highlight.trim())})`, "i")) : [text];
  return (
    <button ref={ref} type={type} aria-current={active ? "true" : undefined} onClick={() => onSeek?.(time)} className={cn("grid w-full grid-cols-[3rem_1fr] gap-3 rounded-md border-l-4 px-3 py-2 text-left", active ? "border-foreground bg-muted" : "border-transparent hover:bg-muted", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)} {...props}>
      <span className="pt-0.5 text-xs tabular-nums text-muted-foreground">{stamp(time)}</span>
      <span className="text-sm text-foreground">
        {active && <span className="sr-only">Now speaking. </span>}
        {speaker && <b className="mr-2 text-xs font-semibold uppercase text-muted-foreground">{speaker}</b>}
        <span className={active ? "font-semibold" : undefined}>{parts.map((p, i) => (i % 2 === 1 ? <mark key={i} className="rounded-[2px] bg-transparent font-semibold text-foreground underline decoration-2 underline-offset-4">{p}</mark> : <React.Fragment key={i}>{p}</React.Fragment>))}</span>
      </span>
    </button>
  );
});
TranscriptLine.displayName = "TranscriptLine";

export { TranscriptLine };
