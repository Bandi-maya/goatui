import * as React from "react";
import { cn } from "../lib/utils";

export interface CharacterCounterProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** The text being counted. Characters are counted as the user sees them (emoji count once). */
  value: string;
  max: number;
  /** Share of max where the warning color starts. Default 0.9. */
  warnAt?: number;
  /** Word for the unit, singular and plural by suffix s. Default "character". */
  unit?: string;
}

/** Counter for any input or textarea: "12 / 100". Turns to a warning near the limit and an error over it. Screen readers hear updates only near or over the limit, so typing is not interrupted. */
export const CharacterCounter = React.forwardRef<HTMLParagraphElement, CharacterCounterProps>(({ value, max, warnAt = 0.9, unit = "character", className, ...props }, ref) => {
  const n = Array.from(value).length;
  const over = n > max;
  const near = !over && n >= max * warnAt;
  const left = max - n;
  const plural = (k: number) => `${unit}${Math.abs(k) === 1 ? "" : "s"}`;
  return (
    <p ref={ref} className={cn("text-xs tabular-nums", over ? "text-destructive" : near ? "text-warning" : "text-muted-foreground", className)} {...props}>
      <span aria-hidden="true">{n} / {max}</span>
      <span className="sr-only" aria-live={over || near ? "polite" : "off"}>
        {over ? `${-left} ${plural(-left)} over the limit` : near ? `${left} ${plural(left)} left` : `${n} of ${max} ${unit}s`}
      </span>
    </p>
  );
});
CharacterCounter.displayName = "CharacterCounter";
