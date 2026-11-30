"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface JobPostingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  role: string;
  company: string;
  location?: string;
  tags?: readonly string[];
  blurb?: string;
  meta?: string;
  saved?: boolean;
  defaultSaved?: boolean;
  onSavedChange?: (saved: boolean) => void;
  applied?: boolean;
  onApply?: () => void;
}

/** A role card with a bookmark and a one-shot apply button. */
const JobPosting = React.forwardRef<HTMLDivElement, JobPostingProps>(
  ({ role, company, location, tags = [], blurb, meta, saved, defaultSaved = false, onSavedChange, applied, onApply, className, ...props }, ref) => {
    const [innerSaved, setInnerSaved] = React.useState(defaultSaved);
    const [innerApplied, setInnerApplied] = React.useState(false);
    const isSaved = saved ?? innerSaved;
    const isApplied = applied ?? innerApplied;
    return (
      <div ref={ref} className={cn("w-full max-w-[380px] rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-md", className)} {...props}>
        <div className="flex items-start gap-3">
          <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">{company[0]}</span>
          <div className="min-w-0 flex-1">
            <strong className="block leading-tight">{role}</strong>
            <span className="text-xs text-muted-foreground">{company}{location ? ` · ${location}` : ""}</span>
          </div>
          <button
            type="button"
            aria-pressed={isSaved}
            aria-label={isSaved ? "Remove bookmark" : "Bookmark this role"}
            onClick={() => {
              if (saved === undefined) setInnerSaved(!isSaved);
              onSavedChange?.(!isSaved);
            }}
            className={cn("grid size-11 place-items-center rounded-full text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", isSaved ? "text-warning" : "text-muted-foreground")}
          >
            {isSaved ? "★" : "☆"}
          </button>
        </div>
        {tags.length ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <span key={t} className="rounded bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground">{t}</span>
            ))}
          </div>
        ) : null}
        {blurb ? <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{blurb}</p> : null}
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-xs text-muted-foreground">{meta}</span>
          <button
            type="button"
            disabled={isApplied}
            onClick={() => {
              if (applied === undefined) setInnerApplied(true);
              onApply?.();
            }}
            className="min-h-11 rounded-full bg-foreground px-5 text-sm font-semibold text-background transition-transform active:scale-[0.96] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {isApplied ? "Applied" : "Easy apply"}
          </button>
        </div>
      </div>
    );
  }
);
JobPosting.displayName = "JobPosting";

export { JobPosting };
