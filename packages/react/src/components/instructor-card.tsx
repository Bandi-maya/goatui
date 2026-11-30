"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InstructorCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  name: string;
  /** e.g. "Staff engineer, ex-ACME". */
  headline?: string;
  rating?: number;
  learners?: string;
  coursesCount?: number;
  bio?: string;
}

/** Instructor card: initials avatar, name, headline and quick stats. */
const InstructorCard = React.forwardRef<HTMLElement, InstructorCardProps>(
  ({ className, "aria-label": ariaLabel, name, headline, rating, learners, coursesCount, bio, ...props }, ref) => {
    const initials = name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]!.toUpperCase())
      .join("");
    const stats = [
      rating !== undefined && { label: "Rating", value: rating.toFixed(1) },
      learners && { label: "Learners", value: learners },
      coursesCount !== undefined && { label: "Courses", value: String(coursesCount) },
    ].filter(Boolean) as { label: string; value: string }[];
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-sm px-4 py-10 sm:px-6">
          <div className="rounded-2xl border border-border bg-card p-5 text-center">
            <span aria-hidden className="mx-auto inline-flex size-16 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
              {initials}
            </span>
            <p className="mt-3 text-base font-semibold tracking-tight text-foreground">{name}</p>
            {headline && <p className="text-xs text-muted-foreground">{headline}</p>}
            {stats.length > 0 && (
              <dl className="mt-4 grid grid-cols-3 gap-2">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-xl bg-muted/60 px-2 py-2">
                    <dt className="text-[10px] uppercase tracking-widest text-muted-foreground">{s.label}</dt>
                    <dd className="mt-0.5 text-sm font-semibold tabular-nums text-foreground">{s.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {bio && <p className="mt-3 text-sm text-muted-foreground">{bio}</p>}
          </div>
        </div>
      </section>
    );
  }
);
InstructorCard.displayName = "InstructorCard";

export { InstructorCard };
