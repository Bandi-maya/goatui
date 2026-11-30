"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type FitState = "fits" | "tight" | "too-big";

export interface SpaceFitCheckRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Item name. */
  item: string;
  /** Item width, depth and height. */
  size: { width: number; depth: number; height: number };
  /** Space width, depth and height. */
  space: { width: number; depth: number; height: number };
  /** Unit text. Defaults to cm. */
  unit?: string;
  /** Spare room at or under which a side counts as tight. Defaults to 5. */
  tightAt?: number;
}

const SIDES: { key: "width" | "depth" | "height"; label: string }[] = [{ key: "width", label: "Width" }, { key: "depth", label: "Depth" }, { key: "height", label: "Height" }];
const FW: Record<FitState, string> = { fits: "Fits", tight: "Tight fit", "too-big": "Does not fit" };
const FB: Record<FitState, string> = { fits: "border-success", tight: "border-warning", "too-big": "border-destructive" };

/** A dimensions fit check row. Item size against the space size on each side, the spare room in words, and one verdict (Fits, Tight fit, Does not fit) with a frame from the success, warning and destructive tokens. The sizes are props, nothing is measured. */
const SpaceFitCheckRow = React.forwardRef<HTMLDivElement, SpaceFitCheckRowProps>(({ item, size, space, unit = "cm", tightAt = 5, className, ...props }, ref) => {
  const spare = SIDES.map((s) => ({ ...s, left: space[s.key] - size[s.key] }));
  const min = Math.min(...spare.map((s) => s.left));
  const state: FitState = min < 0 ? "too-big" : min <= tightAt ? "tight" : "fits";
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FB[state], className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{item}</p><p role="status" className="text-xs font-semibold text-foreground">{FW[state]}</p></div>
      <ul className="mt-1.5 flex flex-col gap-0.5">
        {spare.map((s) => (
          <li key={s.key} className="flex flex-wrap justify-between gap-x-3 text-xs"><span className="text-muted-foreground">{s.label} {size[s.key]} of {space[s.key]} {unit}</span><span className="font-semibold text-foreground">{s.left < 0 ? `${-s.left} ${unit} too big` : s.left === 0 ? "No spare room" : `${s.left} ${unit} spare`}</span></li>
        ))}
      </ul>
    </div>
  );
});
SpaceFitCheckRow.displayName = "SpaceFitCheckRow";

export { SpaceFitCheckRow };
