"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, clamp } from "../lib/health-utils";

export interface HealthActivityRing {
  id: string;
  label: string;
  value: number;
  goal: number;
  unit?: string;
  /** Tailwind stroke token class, for example stroke-primary. */
  className?: string;
}

export interface HealthActivityRingsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  rings: readonly HealthActivityRing[];
  title?: string;
}

const strokes = ["stroke-primary", "stroke-success", "stroke-warning", "stroke-foreground"];
const dots = ["bg-primary", "bg-success", "bg-warning", "bg-foreground"];

/** Concentric goal rings with a legend. The first ring is the outermost. */
const HealthActivityRings = React.forwardRef<HTMLDivElement, HealthActivityRingsProps>(({ rings, title = "Activity", className, ...props }, ref) => {
  const size = 120;
  const stroke = 10;
  const gap = 4;
  return (
    <div ref={ref} className={cn(cardShell, "flex max-w-[360px] items-center gap-4", className)} {...props}>
      <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${title}: ${rings.map((r) => `${r.label} ${Math.round(clamp(r.value / r.goal, 0, 9) * 100)}%`).join(", ")}`} className="size-28 shrink-0 -rotate-90">
        {rings.map((r, i) => {
          const radius = size / 2 - stroke / 2 - i * (stroke + gap);
          const c = 2 * Math.PI * radius;
          const f = clamp(r.value / r.goal, 0, 1);
          return (
            <g key={r.id}>
              <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={stroke} className="stroke-secondary" />
              <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - f)} className={cn("transition-[stroke-dashoffset] duration-500 motion-reduce:transition-none", r.className ?? strokes[i % strokes.length])} />
            </g>
          );
        })}
      </svg>
      <ul className="min-w-0 flex-1 space-y-1.5 text-sm">
        {rings.map((r, i) => (
          <li key={r.id}>
            <span className="flex items-center gap-2 text-xs text-muted-foreground"><i aria-hidden="true" className={cn("size-2 rounded-full", dots[i % dots.length])} />{r.label}</span>
            <span className="font-semibold tabular-nums">{r.value}<span className="font-normal text-muted-foreground"> / {r.goal}{r.unit ? ` ${r.unit}` : ""}</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
});
HealthActivityRings.displayName = "HealthActivityRings";

export { HealthActivityRings };
