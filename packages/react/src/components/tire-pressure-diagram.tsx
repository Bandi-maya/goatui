"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell } from "../lib/auto-utils";

export interface TirePressures {
  fl: number;
  fr: number;
  rl: number;
  rr: number;
}

export interface TirePressureDiagramProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "children"> {
  pressures: TirePressures;
  unit?: string;
  /** Healthy range. Outside it a tire is flagged low or high. */
  range?: { min: number; max: number };
}

const NAMES: Record<keyof TirePressures, string> = { fl: "Front left", fr: "Front right", rl: "Rear left", rr: "Rear right" };
const POS: Record<keyof TirePressures, string> = { fl: "left-0 top-3", fr: "right-0 top-3", rl: "bottom-3 left-0", rr: "bottom-3 right-0" };

/** A top-down car with the pressure at each wheel. Each wheel is also announced as text. */
const TirePressureDiagram = React.forwardRef<HTMLDivElement, TirePressureDiagramProps>(({ pressures, unit = "psi", range = { min: 30, max: 36 }, className, ...props }, ref) => (
  <div ref={ref} className={cn(cardShell, "max-w-[260px]", className)} {...props}>
    <div className="relative mx-auto h-48 w-44">
      <div aria-hidden="true" className="absolute inset-x-10 inset-y-0 rounded-[2rem] border-2 border-border bg-secondary" />
      <ul className="contents">
        {(Object.keys(NAMES) as (keyof TirePressures)[]).map((k) => {
          const v = pressures[k];
          const flag = v < range.min ? "low" : v > range.max ? "high" : "ok";
          return (
            <li key={k} aria-label={`${NAMES[k]} ${v} ${unit}, ${flag}`} className={cn("absolute w-16 rounded-xl border bg-card px-1 py-1.5 text-center", POS[k], flag === "ok" ? "border-border" : "border-warning")}>
              <span aria-hidden="true" className="block text-sm font-bold tabular-nums">{v}</span>
              <span aria-hidden="true" className={cn("block text-[10px]", flag === "ok" ? "text-muted-foreground" : "font-semibold text-warning")}>{flag === "ok" ? unit : flag === "low" ? "Low" : "High"}</span>
            </li>
          );
        })}
      </ul>
    </div>
  </div>
));
TirePressureDiagram.displayName = "TirePressureDiagram";

export { TirePressureDiagram };
