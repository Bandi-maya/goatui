"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PlayMood = "happy" | "okay" | "tired" | "upset";

export interface PlayDayPart {
  id: string;
  /** Part of the day as written, for example Morning. */
  part: string;
  /** Mood noted by staff. */
  mood: PlayMood;
  /** Note as written. */
  note?: string;
}

export interface PlayReportRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Parts of the day with staff notes. */
  parts: PlayDayPart[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const MOOD: Record<PlayMood, string> = { happy: "Happy", okay: "Okay", tired: "Tired", upset: "Upset" };
const MOUTH: Record<PlayMood, string> = { happy: "M6 12q4 4 8 0", okay: "M6 13h8", tired: "M6 13q4-2 8 0", upset: "M6 14q4-4 8 0" };

/** A day report row. Each part of the day with a small face drawn by mouth shape and the mood in words (Happy, Okay, Tired, Upset), and the staff note. A line counts the parts logged (3 parts of the day logged). Moods and notes are staff entries as props, nothing is advised. */
const PlayReportRow = React.forwardRef<HTMLDivElement, PlayReportRowProps>(({ parts, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <ul className="flex flex-col gap-2">
      {parts.map((p) => (
        <li key={p.id} className="flex items-start gap-3">
          <svg aria-hidden viewBox="0 0 20 20" className="h-7 w-7 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="10" cy="10" r="8.5" /><circle cx="7" cy="8" r="0.8" fill="currentColor" /><circle cx="13" cy="8" r="0.8" fill="currentColor" /><path d={MOUTH[p.mood]} /></svg>
          <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{p.part}, {MOOD[p.mood]}</span>{p.note && <span className="block text-xs text-muted-foreground">{p.note}</span>}</span>
        </li>
      ))}
    </ul>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{plural(parts.length, "part")} of the day logged</p>
  </div>
));
PlayReportRow.displayName = "PlayReportRow";

export { PlayReportRow };
