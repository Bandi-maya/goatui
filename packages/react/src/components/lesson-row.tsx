"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface LessonRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  /** 1-based position in the module. */
  index: number;
  title: string;
  /** e.g. "12 min" or "Video · 12 min". */
  meta?: string;
  complete?: boolean;
  defaultComplete?: boolean;
  onCompleteChange?: (complete: boolean) => void;
  /** Currently playing / active lesson highlight. */
  active?: boolean;
  href?: string;
}

/** Lesson list row: number, title, meta and a completion check. */
const LessonRow = React.forwardRef<HTMLElement, LessonRowProps>(
  ({ className, "aria-label": ariaLabel, index, title, meta, complete, defaultComplete = false, onCompleteChange, active = false, href, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultComplete);
    const done = complete ?? inner;
    const flip = () => {
      if (complete === undefined) setInner(!done);
      onCompleteChange?.(!done);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full border-b border-border", active && "bg-muted/40", className)} {...props}>
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            role="checkbox"
            aria-checked={done}
            aria-label={`Mark lesson ${index} ${title} complete`}
            onClick={flip}
            className={cn(
              "inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              done ? "border-success bg-success text-success-foreground" : "border-border text-transparent hover:border-muted-foreground/50"
            )}
          >
            <IconCheck size={15} />
          </button>
          <span aria-hidden className={cn("w-6 shrink-0 text-center text-sm tabular-nums", done ? "text-muted-foreground" : "text-foreground")}>
            {index}
          </span>
          <div className="min-w-0 flex-1">
            {href ? (
              <a href={href} className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <p className={cn("truncate text-sm font-medium", done ? "text-muted-foreground" : "text-foreground")}>{title}</p>
                {meta && <p className="truncate text-xs text-muted-foreground">{meta}</p>}
              </a>
            ) : (
              <>
                <p className={cn("truncate text-sm font-medium", done ? "text-muted-foreground" : "text-foreground")}>{title}</p>
                {meta && <p className="truncate text-xs text-muted-foreground">{meta}</p>}
              </>
            )}
          </div>
          {active && <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">Now playing</span>}
        </div>
      </section>
    );
  }
);
LessonRow.displayName = "LessonRow";

export { LessonRow };
