"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DivergingDatum {
  label: string;
  value: number;
}

const DEFAULT_DATA: DivergingDatum[] = [
  { label: "Jul", value: 12 }, { label: "Aug", value: -8 }, { label: "Sep", value: 21 },
  { label: "Oct", value: -4 }, { label: "Nov", value: 17 }, { label: "Dec", value: 29 },
];

export interface DivergingBarsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data?: DivergingDatum[];
  /** Value that maps to a full-height bar; defaults to the largest absolute value padded. */
  max?: number;
  formatValue?: (v: number) => string;
  "aria-label": string;
}

/** Positive and negative bars growing from a shared zero line. */
const DivergingBars = React.forwardRef<HTMLDivElement, DivergingBarsProps>(
  ({ data = DEFAULT_DATA, max, formatValue = (v) => String(v), className, ...props }, ref) => {
    const [hov, setHov] = React.useState<number | null>(null);
    const ceiling = max ?? Math.max(...data.map((d) => Math.abs(d.value))) * 1.1;
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <div className="relative flex h-40 items-stretch gap-2" role="img">
          <span aria-hidden className="absolute left-0 right-0 top-1/2 h-px bg-border" />
          {data.map((d, i) => (
            <div key={d.label + i} className="relative flex flex-1 flex-col" onPointerEnter={() => setHov(i)} onPointerLeave={() => setHov(null)}>
              <span
                className={cn(
                  "absolute left-1 right-1 rounded-[4px] transition-opacity",
                  d.value >= 0 ? "bottom-1/2 bg-success" : "top-1/2 bg-destructive",
                  hov === i ? "opacity-100" : "opacity-80"
                )}
                style={{ height: `${(Math.abs(d.value) / ceiling) * 50}%` }}
              />
              <span className="absolute -bottom-5 left-0 right-0 text-center text-muted-foreground">{d.label}</span>
            </div>
          ))}
        </div>
        <p aria-live="polite" className="mt-6 text-muted-foreground">
          {hov === null ? "Hover a column." : `${data[hov].label}: ${formatValue(data[hov].value)}`}
        </p>
      </div>
    );
  }
);
DivergingBars.displayName = "DivergingBars";

export { DivergingBars };
