"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScorecardRatingRowProps {
  label: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Words for each score, from lowest. */
  scale?: readonly string[];
  className?: string;
}

const DEFAULT = ["Strong no", "No", "Mixed", "Yes", "Strong yes"];

/** Interview rating as a radio group with arrow keys. The chosen score is also written as a word. */
function ScorecardRatingRow({ label, value, defaultValue, onValueChange, scale = DEFAULT, className }: ScorecardRatingRowProps) {
  const [inner, setInner] = React.useState<number | undefined>(defaultValue);
  const cur = value ?? inner;
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const pick = (i: number) => { if (value === undefined) setInner(i + 1); onValueChange?.(i + 1); refs.current[i]?.focus(); };
  return (
    <div className={cn("flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)}>
      <span id={`${label}-lbl`} className="min-w-28 flex-1 text-sm font-medium text-foreground">{label}</span>
      <div role="radiogroup" aria-labelledby={`${label}-lbl`} className="flex gap-1">
        {scale.map((w, i) => (
          <button key={w} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={cur === i + 1} aria-label={`${i + 1}, ${w}`} tabIndex={cur === i + 1 || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(i)}
            onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); pick(Math.min(scale.length - 1, (cur ?? 0))); } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); pick(Math.max(0, (cur ?? 2) - 2)); } }}
            className={cn("min-h-11 min-w-11 rounded-lg border text-sm font-medium transition-[transform,background-color] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", cur === i + 1 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-muted text-foreground hover:bg-accent")}>{i + 1}</button>
        ))}
      </div>
      <p role="status" className="w-full text-xs text-muted-foreground">{cur ? `${cur} of ${scale.length}: ${scale[cur - 1]}` : "Not rated"}</p>
    </div>
  );
}

export { ScorecardRatingRow };
