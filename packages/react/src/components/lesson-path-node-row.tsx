"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LessonPathNodeRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  /** Lesson name. */
  lesson: string;
  /** Short line, for example 5 words, 3 min. */
  detail?: string;
  state: "done" | "current" | "locked";
  /** Stars earned, 0 to 3, for done lessons. */
  stars?: 0 | 1 | 2 | 3;
  /** Draws the connector line below the node. */
  connector?: boolean;
}

const W = { done: "Done", current: "Start here", locked: "Locked" };

/** A row on a learning path. A round node on a connector line (a tick when done, a play mark when current, a lock when locked), the lesson name, a state word, and stars out of three. Locked rows are disabled. */
const LessonPathNodeRow = React.forwardRef<HTMLButtonElement, LessonPathNodeRowProps>(({ lesson, detail, state, stars = 0, connector = true, className, type = "button", disabled, ...props }, ref) => (
  <div className="flex w-full max-w-sm gap-3">
    <div className="flex w-10 shrink-0 flex-col items-center"><span aria-hidden className={cn("flex h-10 w-10 items-center justify-center rounded-full border-2 border-foreground", state === "done" && "bg-foreground text-background", state === "current" && "ring-2 ring-foreground ring-offset-2 ring-offset-background", state === "locked" && "border-dashed border-muted-foreground text-muted-foreground")}><svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{state === "done" ? <path d="M4 10.5l4 4 8-9" /> : state === "current" ? <path d="M7 4l9 6-9 6z" fill="currentColor" /> : <path d="M5 9h10v8H5zM7 9V6a3 3 0 016 0v3" />}</svg></span>{connector && <span aria-hidden className={cn("w-0.5 flex-1 min-h-4", state === "done" ? "bg-foreground" : "border-l-2 border-dashed border-muted-foreground")} />}</div>
    <button ref={ref} type={type} disabled={disabled ?? state === "locked"} aria-current={state === "current" ? "step" : undefined} className={cn("mb-2 min-h-12 flex-1 rounded-md border px-3 py-2 text-left disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", state === "current" ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <span className="flex items-center justify-between gap-2"><span className="text-sm font-semibold text-foreground">{lesson}</span><span className="text-xs text-muted-foreground">{W[state]}</span></span>
      <span className="flex items-center justify-between gap-2"><span className="text-xs text-muted-foreground">{detail}</span>{state === "done" && <span className="text-xs font-semibold tabular-nums text-foreground" aria-label={`${stars} of 3 stars`}>{"*".repeat(stars)}{"-".repeat(3 - stars)}</span>}</span>
    </button>
  </div>
));
LessonPathNodeRow.displayName = "LessonPathNodeRow";

export { LessonPathNodeRow };
