"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RecipeMetaChipsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Average rating, 0 to 5. */
  rating: number;
  ratings?: number;
  /** Total time in minutes. */
  minutes: number;
  difficulty?: "Easy" | "Medium" | "Hard";
  servings?: number;
}

const chip = "inline-flex min-h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2 text-xs text-foreground";
const time = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}` : `${m} min`);

/** A row of recipe facts as chips: a star rating written as a number with the count of ratings, total time, difficulty as a word with one to three bars, and servings. */
const RecipeMetaChips = React.forwardRef<HTMLDivElement, RecipeMetaChipsProps>(({ rating, ratings, minutes, difficulty, servings, className, ...props }, ref) => {
  const r = Math.min(5, Math.max(0, rating)), level = difficulty === "Easy" ? 1 : difficulty === "Medium" ? 2 : 3;
  return (
    <div ref={ref} role="list" className={cn("flex w-full max-w-md flex-wrap gap-1.5", className)} {...props}>
      <span role="listitem" aria-label={`Rated ${r.toFixed(1)} out of 5${ratings ? `, ${ratings} ratings` : ""}`} className={chip}>
        <span aria-hidden className="flex gap-px">{[1, 2, 3, 4, 5].map((i) => <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5" fill={r >= i - 0.25 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M10 2l2.4 5 5.4.7-4 3.8 1 5.4L10 14l-4.8 2.7 1-5.4-4-3.8 5.4-.7z" /></svg>)}</span>
        <span className="font-semibold tabular-nums">{r.toFixed(1)}</span>{ratings !== undefined && <span className="tabular-nums text-muted-foreground">({ratings})</span>}
      </span>
      <span role="listitem" className={chip}><svg viewBox="0 0 20 20" aria-hidden className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="10" cy="10" r="7" /><path d="M10 6v4l3 2" /></svg><span className="font-semibold tabular-nums">{time(minutes)}</span></span>
      {difficulty && <span role="listitem" className={chip}><span aria-hidden className="flex items-end gap-0.5">{[1, 2, 3].map((i) => <span key={i} style={{ height: 4 + i * 3 }} className={cn("w-1 rounded-[1px]", i <= level ? "bg-foreground" : "border border-border")} />)}</span><span className="font-semibold">{difficulty}</span></span>}
      {servings !== undefined && <span role="listitem" className={chip}><span className="font-semibold tabular-nums">{servings}</span> {servings === 1 ? "serving" : "servings"}</span>}
    </div>
  );
});
RecipeMetaChips.displayName = "RecipeMetaChips";

export { RecipeMetaChips };
