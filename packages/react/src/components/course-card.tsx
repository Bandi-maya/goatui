"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useSpring } from "../lib/card-motion";

export interface CourseModule {
  title: string;
  length: string;
  done: boolean;
}

export interface CourseCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  kicker?: string;
  title: string;
  byline?: string;
  modules: readonly CourseModule[];
  resumeLabel?: string;
  onResume?: () => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const R = 26;
const C = 2 * Math.PI * R;

/** A course with a progress ring and a collapsible module list. */
const CourseCard = React.forwardRef<HTMLDivElement, CourseCardProps>(
  ({ kicker, title, byline, modules, resumeLabel = "Resume", onResume, open, defaultOpen = false, onOpenChange, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultOpen);
    const isOpen = open ?? inner;
    const done = modules.filter((m) => m.done).length;
    const frac = modules.length ? done / modules.length : 0;
    const p = useSpring(frac, { stiffness: 100, damping: 16 });
    const listId = React.useId();
    return (
      <div ref={ref} className={cn("w-full max-w-[360px] rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-md", className)} {...props}>
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 64 64" className="size-16 shrink-0 -rotate-90" role="img" aria-label={`${done} of ${modules.length} modules complete`}>
            <circle cx="32" cy="32" r={R} fill="none" strokeWidth="6" className="stroke-secondary" />
            <circle cx="32" cy="32" r={R} fill="none" strokeWidth="6" strokeLinecap="round" className="stroke-primary" strokeDasharray={C} strokeDashoffset={(C * (1 - p)).toFixed(1)} />
            <text x="32" y="36" textAnchor="middle" className="rotate-90 origin-center fill-foreground text-[14px] font-bold">{Math.round(frac * 100)}%</text>
          </svg>
          <div className="min-w-0">
            {kicker ? <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">{kicker}</span> : null}
            <strong className="block leading-tight">{title}</strong>
            {byline ? <span className="text-xs text-muted-foreground">{byline}</span> : null}
          </div>
        </div>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={listId}
          onClick={() => {
            if (open === undefined) setInner(!isOpen);
            onOpenChange?.(!isOpen);
          }}
          className="mt-3 min-h-11 w-full rounded-lg text-left text-sm font-medium text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {isOpen ? "Hide modules" : "Show modules"}
        </button>
        <ol id={listId} hidden={!isOpen} className="space-y-1">
          {modules.map((m, i) => (
            <li key={m.title} className="flex items-center gap-3 py-1.5 text-sm">
              <i className={cn("grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold not-italic", m.done ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground")}>{m.done ? "✓" : i + 1}</i>
              <span className={cn("flex-1", m.done && "text-muted-foreground")}>{m.title}</span>
              <time className="text-xs text-muted-foreground">{m.length}</time>
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={onResume}
          className="mt-3 min-h-11 w-full rounded-full bg-foreground px-4 text-sm font-semibold text-background transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {resumeLabel}
        </button>
      </div>
    );
  }
);
CourseCard.displayName = "CourseCard";

export { CourseCard };
