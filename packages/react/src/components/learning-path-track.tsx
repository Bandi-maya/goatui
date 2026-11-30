"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PathBadge {
  /** Position along the track, 0-100. */
  at: number;
  name: string;
  earned?: boolean;
}

export interface LearningPathTrackProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  course?: string;
  totalLessons?: number;
  completedLessons?: number;
  badges?: PathBadge[];
}

const DEMO_BADGES: PathBadge[] = [
  { at: 25, name: "JS Basics", earned: true },
  { at: 50, name: "Array Ace", earned: true },
  { at: 75, name: "Loop Legend" },
  { at: 100, name: "Function Pro" },
];

/** Learning path track: lesson nodes on a progress bar with badge milestones. */
export const LearningPathTrack = React.forwardRef<HTMLDivElement, LearningPathTrackProps>(function LearningPathTrack(
  { className, course = "JavaScript Foundations", totalLessons = 20, completedLessons = 12, badges = DEMO_BADGES, ...props }, ref
) {
  const pct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  const earned = badges.filter((b) => b.earned).length;
  const nodes = Math.min(totalLessons, 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">{course}</p>
        <p className="shrink-0 text-xs tabular-nums text-muted-foreground">
          {completedLessons} of {totalLessons} lessons
        </p>
      </div>
      <div
        className="relative mt-6"
        role="progressbar"
        aria-valuenow={completedLessons}
        aria-valuemin={0}
        aria-valuemax={totalLessons}
        aria-label={`${course}: ${completedLessons} of ${totalLessons} lessons, ${earned} of ${badges.length} badges`}
      >
        <div className="h-2 w-full rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${pct}%` }} />
        </div>
        {Array.from({ length: nodes }, (_, i) => {
          const at = nodes === 1 ? 0 : (i / (nodes - 1)) * 100;
          const lessonNo = Math.round(((totalLessons / nodes) * (i + 1)));
          const done = lessonNo <= completedLessons;
          const current = !done && lessonNo - Math.ceil(totalLessons / nodes) < completedLessons;
          return (
            <span
              key={i}
              aria-hidden="true"
              className={cn(
                "absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card",
                done ? "bg-primary" : current ? "bg-card ring-2 ring-primary" : "bg-muted-foreground/30"
              )}
              style={{ left: `${at}%` }}
            />
          );
        })}
        {badges.map((b) => (
          <span
            key={b.name}
            className="absolute -top-5 -translate-x-1/2"
            style={{ left: `${b.at}%` }}
            title={b.earned ? `${b.name} earned` : `${b.name} locked`}
          >
            <svg
              viewBox="0 0 24 24"
              className={cn("size-4", b.earned ? "fill-warning" : "fill-muted-foreground/40")}
              aria-hidden="true"
            >
              <path d="M5 3h14v2h3v4a5 5 0 01-5 5h-.42A6 6 0 0113 17.92V20h4v2H7v-2h4v-2.08A6 6 0 017.42 14H7a5 5 0 01-5-5V5h3V3zm-1 4a3 3 0 003 3V7H4v0zm16 0h-3v3a3 3 0 003-3v0z" />
            </svg>
            <span className="sr-only">{b.earned ? `${b.name} badge earned` : `${b.name} badge locked`}</span>
          </span>
        ))}
      </div>
      <p className="mt-3 break-words text-xs tabular-nums text-muted-foreground">
        <span className="font-semibold text-foreground">{pct}%</span> complete · {earned} of {badges.length} badges earned
      </p>
    </div>
  );
});
