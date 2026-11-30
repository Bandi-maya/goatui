import * as React from "react";
import { cn } from "../lib/utils";

export interface DeltaChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Change, for example 12.5 or -3. */
  value: number;
  /** Which direction is good. "down" suits costs and errors. */
  good?: "up" | "down";
  /** Number of chevrons for a big move. The default scales with the size: 1, 2 or 3. */
  chevrons?: number;
  formatValue?: (n: number) => string;
  /** Unit after the number. */
  unit?: string;
  /** Text read out for the change, for example "versus last week". */
  context?: string;
}

/** Change indicator with arrow chevrons. Colour follows whether the move is good or bad, not its direction. */
const DeltaChip = React.forwardRef<HTMLSpanElement, DeltaChipProps>(
  ({ value, good = "up", chevrons, formatValue = (n) => String(Math.abs(n)), unit = "%", context, className, ...props }, ref) => {
    const dir = value > 0 ? "up" : value < 0 ? "down" : "flat";
    const verdict = dir === "flat" ? "neutral" : dir === good ? "good" : "bad";
    const count = chevrons ?? (Math.abs(value) >= 20 ? 3 : Math.abs(value) >= 5 ? 2 : 1);
    return (
      <span ref={ref} data-direction={dir} data-verdict={verdict} aria-label={`${dir === "flat" ? "No change" : `${dir === "up" ? "Up" : "Down"} ${formatValue(value)}${unit}`}${context ? ` ${context}` : ""}`} role="img"
        className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium", verdict === "good" && "bg-success/15 text-success", verdict === "bad" && "bg-destructive/15 text-destructive", verdict === "neutral" && "bg-muted text-muted-foreground", className)} {...props}>
        {dir === "flat" ? <span aria-hidden>–</span> : (
          <svg aria-hidden viewBox="0 0 10 12" className="h-3 w-2.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
            {Array.from({ length: count }, (_, i) => <path key={i} d={dir === "up" ? `M1 ${10 - i * 3} L5 ${6 - i * 3} L9 ${10 - i * 3}` : `M1 ${2 + i * 3} L5 ${6 + i * 3} L9 ${2 + i * 3}`} />)}
          </svg>
        )}
        <span aria-hidden>{formatValue(value)}{unit}</span>
      </span>
    );
  }
);
DeltaChip.displayName = "DeltaChip";
export { DeltaChip };
