import * as React from "react";
import { cn } from "../lib/utils";
import { tone as toneColor, type GoatTone } from "../lib/gallery-utils";

export interface HeatDay {
  /** Label for the cell, for example an ISO date. */
  date: string;
  value: number;
}

export interface HeatStripProps extends React.HTMLAttributes<HTMLDivElement> {
  days: HeatDay[];
  tone?: GoatTone;
  /** Rows per column. 7 gives a calendar grid, 1 a single strip. */
  rows?: number;
  /** Intensity steps, including the empty one. */
  levels?: number;
  cell?: number;
  label?: string;
  lessLabel?: string;
  moreLabel?: string;
  formatValue?: (n: number) => string;
}

/** Calendar heat strip: one square per day, shaded by value. Fills column by column. Cells are read out as a list. */
const HeatStrip = React.forwardRef<HTMLDivElement, HeatStripProps>(
  ({ days, tone = "success", rows = 7, levels = 5, cell = 14, label = "Activity", lessLabel = "Less", moreLabel = "More", formatValue = (n) => String(n), className, ...props }, ref) => {
    const max = Math.max(1, ...days.map((d) => d.value));
    const level = (v: number) => (v <= 0 ? 0 : Math.min(levels - 1, Math.ceil((v / max) * (levels - 1))));
    const alpha = (l: number) => (l === 0 ? 0 : 0.2 + (0.8 * l) / (levels - 1));
    return (
      <div ref={ref} className={cn("inline-grid gap-2", className)} {...props}>
        <ul aria-label={label} className="grid grid-flow-col gap-[3px]" style={{ gridTemplateRows: `repeat(${rows}, ${cell}px)`, gridAutoColumns: `${cell}px` }}>
          {days.map((d) => {
            const l = level(d.value);
            return <li key={d.date} data-level={l} title={`${d.date}: ${formatValue(d.value)}`} aria-label={`${d.date}: ${formatValue(d.value)}`} className="rounded-[3px]" style={{ background: l === 0 ? toneColor("muted-foreground", 0.12) : toneColor(tone, alpha(l)) }} />;
          })}
        </ul>
        <div aria-hidden className="flex items-center justify-end gap-1 text-[11px] text-muted-foreground">
          {lessLabel}
          {Array.from({ length: levels }, (_, l) => <span key={l} className="size-2.5 rounded-[2px]" style={{ background: l === 0 ? toneColor("muted-foreground", 0.12) : toneColor(tone, alpha(l)) }} />)}
          {moreLabel}
        </div>
      </div>
    );
  }
);
HeatStrip.displayName = "HeatStrip";
export { HeatStrip };
