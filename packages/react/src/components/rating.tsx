"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { clamp } from "../lib/dates";

const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const press = "transition-transform duration-100 active:scale-[0.97]";

interface RatingBase extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Selected score. 0 means nothing chosen. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  disabled?: boolean;
  /** Show the score without letting people change it. */
  readOnly?: boolean;
  /** Accessible name of the group. */
  label?: string;
}

function useScore(value: number | undefined, defaultValue: number, onValueChange?: (v: number) => void) {
  const [inner, setInner] = React.useState(defaultValue);
  const current = value ?? inner;
  const set = (v: number) => {
    if (value === undefined) setInner(v);
    onValueChange?.(v);
  };
  return [current, set] as const;
}

/** Roving radio keys for a row of scores. Returns the next score or null. */
function stepKey(e: React.KeyboardEvent, current: number, min: number, max: number): number | null {
  if (e.key === "ArrowRight" || e.key === "ArrowUp") return clamp(current + 1, min, max);
  if (e.key === "ArrowLeft" || e.key === "ArrowDown") return clamp(current - 1, min, max);
  if (e.key === "Home") return min;
  if (e.key === "End") return max;
  return null;
}

export interface RatingStarsProps extends RatingBase {
  /** Number of stars. */
  max?: number;
  /** One word per score, shown under the stars and in the aria labels. Index 0 is score 1. */
  labels?: readonly string[];
  /** Text shown while nothing is chosen. */
  emptyLabel?: string;
}

const DEFAULT_LABELS = ["Poor", "Fair", "Good", "Great", "Excellent"] as const;

function Star({ on }: { on: boolean }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden className={cn("transition-[transform,color] duration-150", on ? "scale-100 text-primary" : "scale-90 text-muted-foreground/40")}>
      <path d="M12 2.8l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.7 6.1 20.8l1.2-6.5L2.5 9.7l6.6-.9z" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

/** A row of stars. Hover previews a score, click or arrow keys set it. Works as a radio group. */
const RatingStars = React.forwardRef<HTMLDivElement, RatingStarsProps>(
  ({ value, defaultValue = 0, onValueChange, disabled, readOnly, label = "Rating", max = 5, labels = DEFAULT_LABELS, emptyLabel = "Tap a star", className, ...props }, ref) => {
    const [score, setScore] = useScore(value, defaultValue, onValueChange);
    const [hover, setHover] = React.useState(0);
    const shown = hover || score;
    const inert = disabled || readOnly;
    const word = (n: number) => labels[n - 1] ?? String(n);
    return (
      <div ref={ref} className={cn("inline-flex flex-col items-center gap-1", className)} {...props}>
        <div role="radiogroup" aria-label={label} aria-readonly={readOnly || undefined} aria-disabled={disabled || undefined} onMouseLeave={() => setHover(0)} onKeyDown={(e) => { if (inert) return; const n = stepKey(e, score || 0, 1, max); if (n !== null) { e.preventDefault(); setScore(n); } }} className="flex">
          {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
            <button key={n} type="button" role="radio" aria-checked={score === n} aria-label={`${n} of ${max}, ${word(n)}`} disabled={disabled} tabIndex={score === n || (score === 0 && n === 1) ? 0 : -1} onMouseEnter={() => !inert && setHover(n)} onClick={() => !inert && setScore(n)} className={cn("grid h-11 w-11 place-items-center rounded-xl", !inert && press, readOnly && "cursor-default", "disabled:opacity-50", ring)}>
              <Star on={n <= shown} />
            </button>
          ))}
        </div>
        <p className="min-h-5 text-sm text-muted-foreground" role="status">{shown ? word(shown) : emptyLabel}</p>
      </div>
    );
  }
);
RatingStars.displayName = "RatingStars";

export interface NpsScaleProps extends RatingBase {
  min?: number;
  max?: number;
  lowLabel?: string;
  highLabel?: string;
}

/** A 0 to 10 score row (Net Promoter style). Cells fill up to the chosen score. */
const NpsScale = React.forwardRef<HTMLDivElement, NpsScaleProps>(
  ({ value, defaultValue = -1, onValueChange, disabled, readOnly, label = "Likelihood to recommend", min = 0, max = 10, lowLabel = "Not likely", highLabel = "Very likely", className, ...props }, ref) => {
    const [score, setScore] = useScore(value, defaultValue, onValueChange);
    const inert = disabled || readOnly;
    const cells = Array.from({ length: max - min + 1 }, (_, i) => min + i);
    return (
      <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
        <div role="radiogroup" aria-label={label} onKeyDown={(e) => { if (inert) return; const n = stepKey(e, score < min ? min - 1 : score, min, max); if (n !== null) { e.preventDefault(); setScore(n); } }} className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cells.length}, minmax(0, 1fr))` }}>
          {cells.map((n) => (
            <button key={n} type="button" role="radio" aria-checked={score === n} disabled={disabled} tabIndex={score === n || (score < min && n === min) ? 0 : -1} onClick={() => !inert && setScore(n)} className={cn("h-11 min-w-0 rounded-lg border text-sm font-medium tabular-nums disabled:opacity-50", !inert && press, ring, score >= min && n <= score ? "border-transparent bg-primary text-primary-foreground" : "border-border bg-card text-foreground")}>
              {n}
            </button>
          ))}
        </div>
        <div className="mt-1 flex justify-between text-xs text-muted-foreground"><span>{lowLabel}</span><span>{highLabel}</span></div>
      </div>
    );
  }
);
NpsScale.displayName = "NpsScale";

const FACES = [
  { name: "Awful", mouth: "M8 16.5c1-1.4 2.4-2 4-2s3 .6 4 2", brow: true },
  { name: "Bad", mouth: "M8.5 16c1-.8 2.2-1.2 3.5-1.2s2.5.4 3.5 1.2" },
  { name: "Okay", mouth: "M8.5 15.5h7" },
  { name: "Good", mouth: "M8.5 14.5c1 1 2.2 1.5 3.5 1.5s2.5-.5 3.5-1.5" },
  { name: "Great", mouth: "M7.5 13.8c1.2 2.2 2.8 3 4.5 3s3.3-.8 4.5-3z", fill: true },
] as const;

export interface EmojiRatingProps extends RatingBase {}

/** Five faces from awful to great. Always five scores (1 to 5). */
const EmojiRating = React.forwardRef<HTMLDivElement, EmojiRatingProps>(
  ({ value, defaultValue = 0, onValueChange, disabled, readOnly, label = "How was it?", className, ...props }, ref) => {
    const [score, setScore] = useScore(value, defaultValue, onValueChange);
    const inert = disabled || readOnly;
    return (
      <div ref={ref} className={cn("inline-flex flex-col items-center gap-1", className)} {...props}>
        <div role="radiogroup" aria-label={label} onKeyDown={(e) => { if (inert) return; const n = stepKey(e, score || 0, 1, 5); if (n !== null) { e.preventDefault(); setScore(n); } }} className="flex gap-1">
          {FACES.map((f, i) => {
            const n = i + 1, on = score === n;
            return (
              <button key={f.name} type="button" role="radio" aria-checked={on} aria-label={f.name} disabled={disabled} tabIndex={on || (score === 0 && n === 1) ? 0 : -1} onClick={() => !inert && setScore(n)} className={cn("grid h-12 w-12 place-items-center rounded-full border transition-[transform,background-color,color] duration-150 disabled:opacity-50", !inert && press, ring, on ? "scale-110 border-transparent bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground")}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
                  <circle cx="12" cy="12" r="9.2" />
                  <circle cx="9" cy="10" r=".7" fill="currentColor" />
                  <circle cx="15" cy="10" r=".7" fill="currentColor" />
                  <path d={f.mouth} fill={"fill" in f && f.fill ? "currentColor" : "none"} />
                </svg>
              </button>
            );
          })}
        </div>
        <p className="min-h-5 text-sm text-muted-foreground" role="status">{score ? FACES[score - 1].name : "Pick a face"}</p>
      </div>
    );
  }
);
EmojiRating.displayName = "EmojiRating";

export { RatingStars, NpsScale, EmojiRating };
