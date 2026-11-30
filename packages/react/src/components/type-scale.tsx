"use client";

import * as React from "react";
import { ChoiceGroup } from "../lib/theme-kit";
import { cn } from "../lib/utils";

const RATIOS = [{ value: "1.125", label: "Major second" }, { value: "1.25", label: "Major third" }, { value: "1.5", label: "Perfect fifth" }] as const;

export interface TypeScaleProps {
  /** Base size in px. Default 16. */
  base?: number;
  /** Number of steps above the base. Default 4. */
  steps?: number;
  defaultRatio?: "1.125" | "1.25" | "1.5";
  onRatioChange?: (ratio: number) => void;
  className?: string;
}

/** Type scale preview. Choose a ratio and every step recalculates. */
function TypeScale({ base = 16, steps = 4, defaultRatio = "1.25", onRatioChange, className }: TypeScaleProps) {
  const [r, setR] = React.useState<string>(defaultRatio);
  const ratio = Number(r);
  return (
    <div className={cn("max-w-md space-y-3", className)}>
      <ChoiceGroup label="Scale ratio" value={r} options={RATIOS} onChange={(v) => { setR(v); onRatioChange?.(Number(v)); }} />
      <ul aria-label="Type scale" className="space-y-1 text-foreground">
        {Array.from({ length: steps + 1 }, (_, i) => steps - i).map((n) => {
          const px = Math.round(base * Math.pow(ratio, n) * 10) / 10;
          return (
            <li key={n} className="flex items-baseline gap-3">
              <span className="w-20 shrink-0 font-mono text-xs text-muted-foreground tabular-nums">{px}px</span>
              <span className="truncate" style={{ fontSize: px, lineHeight: 1.2 }}>Quiet type</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export { TypeScale };
