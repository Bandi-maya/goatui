"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type StudioCoverState = "usual" | "cover" | "cancelled";

export interface StudioCoverRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Class name as written, for example Salsa improvers. */
  lesson: string;
  /** Day and time as written. */
  when: string;
  /** The usual teacher. */
  usualTeacher: string;
  /** The cover teacher, when there is one. */
  coverTeacher?: string;
  /** Usual, cover or cancelled, set by the studio. */
  state: StudioCoverState;
  /** When the change was noted, as written. */
  notedAt?: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A teacher cover row. The class and time, the teacher in words (Taught by Ana Reyes, Cover teacher Sam Brook for Ana Reyes, Class cancelled) with a frame from the plain, warning and destructive tokens, and when the change was noted. The state is set by the studio and nothing is arranged here. */
const StudioCoverRow = React.forwardRef<HTMLDivElement, StudioCoverRowProps>(({ lesson, when, usualTeacher, coverTeacher, state, notedAt, className, ...props }, ref) => {
  const tone = state === "cancelled" ? "destructive" : state === "cover" ? "warning" : "plain";
  const word = state === "cancelled" ? "Class cancelled" : state === "cover" ? `Cover teacher ${coverTeacher ?? "to be named"} for ${usualTeacher}` : `Taught by ${usualTeacher}`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[tone], className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">{lesson}</p><p className="text-xs text-muted-foreground">{when}</p></div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{word}</p>
      {notedAt && state !== "usual" && <p className="text-xs text-muted-foreground">Noted {notedAt}</p>}
    </div>
  );
});
StudioCoverRow.displayName = "StudioCoverRow";

export { StudioCoverRow };
