"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { toneBg, toneCycle, type ChartTone } from "./chart-utils";

export interface BubbleDatum {
  name: string;
  /** Horizontal position, 0-100 %. */
  x: number;
  /** Vertical position, 0-100 %. */
  y: number;
  /** Bubble radius in px (before scaling). */
  r: number;
  tone?: ChartTone;
}

const DEFAULT_DATA: BubbleDatum[] = [
  { name: "Search", x: 30, y: 62, r: 26 }, { name: "Social", x: 58, y: 40, r: 20 },
  { name: "Email", x: 76, y: 66, r: 14 }, { name: "Ads", x: 44, y: 22, r: 17 }, { name: "Referral", x: 82, y: 30, r: 11 },
];

export interface BubbleChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data?: BubbleDatum[];
  /** Field height in px. Default 220. */
  height?: number;
  "aria-label": string;
}

/** Bubbles positioned on a field; size encodes a third value. Tap to select. */
const BubbleChart = React.forwardRef<HTMLDivElement, BubbleChartProps>(
  ({ data = DEFAULT_DATA, height = 220, className, ...props }, ref) => {
    const [sel, setSel] = React.useState<string | null>(null);
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <div className="relative w-full overflow-hidden rounded-lg border border-border" style={{ height }} role="img">
          {data.map((b, i) => (
            <button
              key={b.name}
              type="button"
              aria-pressed={sel === b.name}
              className={cn(
                "absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[10px] font-semibold text-primary-foreground transition-[transform,box-shadow] duration-200 ease-out-strong motion-reduce:transition-none",
                toneBg[b.tone ?? toneCycle[i % toneCycle.length]],
                sel === b.name ? "z-10 scale-110 shadow-lg ring-2 ring-ring" : "opacity-90 hover:scale-105"
              )}
              style={{ left: b.x + "%", top: b.y + "%", width: b.r * 2.4, height: b.r * 2.4 }}
              onClick={() => setSel((s) => (s === b.name ? null : b.name))}
            >
              {b.name}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-1.5 text-muted-foreground">
          {sel ? `${sel} selected - tap again to clear.` : "Tap a bubble."}
        </p>
      </div>
    );
  }
);
BubbleChart.displayName = "BubbleChart";

export { BubbleChart };
