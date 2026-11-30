"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { toneFill, toneStroke } from "./chart-utils";

export interface ComboDatum {
  label: string;
  /** Bar value (left axis). */
  bar: number;
  /** Line value (right axis). */
  line: number;
}

const DEFAULT_DATA: ComboDatum[] = [
  { label: "Jul", bar: 42, line: 22 }, { label: "Aug", bar: 55, line: 27 }, { label: "Sep", bar: 48, line: 24 },
  { label: "Oct", bar: 67, line: 31 }, { label: "Nov", bar: 74, line: 29 }, { label: "Dec", bar: 89, line: 36 },
];

export interface ComboBarsLineProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data?: ComboDatum[];
  /** Axis ceilings; default to the data maxima padded. */
  barMax?: number;
  lineMax?: number;
  /** Formats the live readout. */
  formatBar?: (v: number) => string;
  formatLine?: (v: number) => string;
  "aria-label": string;
}

/** Bars with an overlaid line on a second scale; hover a column for its values. */
const ComboBarsLine = React.forwardRef<HTMLDivElement, ComboBarsLineProps>(
  ({ data = DEFAULT_DATA, barMax, lineMax, formatBar = (v) => String(v), formatLine = (v) => String(v), className, ...props }, ref) => {
    const [hov, setHov] = React.useState<number | null>(null);
    const W = 560, H = 230, P = 30, bw = 34;
    const step = (W - P * 2) / data.length;
    const maxB = barMax ?? Math.max(...data.map((d) => d.bar)) * 1.15;
    const maxL = lineMax ?? Math.max(...data.map((d) => d.line)) * 1.15;
    const yB = (v: number) => H - P - (v / maxB) * (H - P * 2);
    const yL = (v: number) => H - P - (v / maxL) * (H - P * 2);
    return (
      <div ref={ref} className={cn("w-full text-xs", className)} {...props}>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img">
          {[0.33, 0.66].map((f) => (
            <line key={f} x1={P} x2={W - P} y1={H - P - f * (H - P * 2)} y2={H - P - f * (H - P * 2)} className="stroke-border" />
          ))}
          {data.map((d, i) => (
            <g key={d.label + i} onPointerEnter={() => setHov(i)} onPointerLeave={() => setHov(null)}>
              <rect
                x={P + i * step + (step - bw) / 2}
                width={bw}
                y={yB(d.bar)}
                height={H - P - yB(d.bar)}
                rx={5}
                className={cn(toneFill.primary, "transition-opacity", hov === i ? "opacity-100" : "opacity-80")}
              />
              <text x={P + i * step + step / 2} y={H - 8} textAnchor="middle" className="fill-muted-foreground text-[10px]">
                {d.label}
              </text>
            </g>
          ))}
          <polyline
            points={data.map((d, i) => `${(P + i * step + step / 2).toFixed(1)},${yL(d.line).toFixed(1)}`).join(" ")}
            fill="none"
            strokeWidth={2.5}
            strokeLinecap="round"
            className={toneStroke.warning}
          />
          {data.map((d, i) => (
            <circle key={d.label + i} cx={P + i * step + step / 2} cy={yL(d.line)} r={4} className={toneFill.warning} />
          ))}
        </svg>
        <p aria-live="polite" className="mt-1.5 text-muted-foreground">
          {hov === null ? "Hover a column." : `${data[hov].label}: ${formatBar(data[hov].bar)}, ${formatLine(data[hov].line)}`}
        </p>
      </div>
    );
  }
);
ComboBarsLine.displayName = "ComboBarsLine";

export { ComboBarsLine };
