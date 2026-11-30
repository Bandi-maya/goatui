"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export type LessonState = "done" | "current" | "open" | "locked";

export interface PathLesson { id: string; title: string; state: LessonState; /** Short text such as "5 min". */ meta?: string }

export interface LessonPathMapProps extends React.HTMLAttributes<HTMLOListElement> {
  lessons: readonly PathLesson[];
  onLessonSelect?: (id: string) => void;
}

/** A winding path of lesson nodes. Done lessons show a check, the current one is ringed, and locked ones cannot be pressed. */
const LessonPathMap = React.forwardRef<HTMLOListElement, LessonPathMapProps>(({ lessons, onLessonSelect, className, ...props }, ref) => {
  const offsets = [0, 28, 44, 28, 0, -28, -44, -28];
  return (
    <ol ref={ref} className={cn("flex flex-col items-center gap-5 py-2", className)} {...props}>
      {lessons.map((l, i) => (
        <li key={l.id} className="flex w-full items-center justify-center" style={{ transform: `translateX(${offsets[i % offsets.length]}px)` }}>
          <button type="button" disabled={l.state === "locked"} aria-current={l.state === "current" ? "step" : undefined} onClick={() => onLessonSelect?.(l.id)} className="group flex flex-col items-center gap-1 focus-visible:outline-none disabled:cursor-not-allowed">
            <span className={cn("flex h-14 w-14 items-center justify-center rounded-full border-2 text-sm font-semibold tabular-nums transition-transform group-active:scale-[0.96] group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2 ring-offset-background", l.state === "done" && "border-primary bg-primary text-primary-foreground", l.state === "current" && "border-primary bg-card text-foreground ring-4 ring-primary/25", l.state === "open" && "border-border bg-card text-foreground", l.state === "locked" && "border-border bg-muted text-muted-foreground")}>
              {l.state === "done" ? <CheckIcon className="h-5 w-5" /> : i + 1}
            </span>
            <span className={cn("max-w-28 text-center text-xs", l.state === "locked" ? "text-muted-foreground" : "text-foreground")}>{l.title}</span>
            {l.meta && <span className="text-[11px] text-muted-foreground">{l.meta}</span>}
            {l.state === "locked" && <span className="sr-only">Locked</span>}
          </button>
        </li>
      ))}
    </ol>
  );
});
LessonPathMap.displayName = "LessonPathMap";

export { LessonPathMap };
