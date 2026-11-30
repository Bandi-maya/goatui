"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export type AlgaeLevel = "none" | "light" | "heavy";
export interface AlgaeLevelPickerRowProps extends Base {
  value: AlgaeLevel;
  onValueChange: (value: AlgaeLevel) => void;
}

const LV: { id: AlgaeLevel; name: string; hint: string }[] = [{ id: "none", name: "None", hint: "Glass is clear" }, { id: "light", name: "Light", hint: "Film on glass" }, { id: "heavy", name: "Heavy", hint: "Coats plants" }];

/** Algae level check. A radio group with arrow-key movement. */
export const AlgaeLevelPickerRow = React.forwardRef<HTMLDivElement, AlgaeLevelPickerRowProps>(({ value, onValueChange, className, label, ...props }, ref) => {
  const move = (i: number, d: number) => { const n = LV[(i + d + LV.length) % LV.length]; if (n) onValueChange(n.id); };
  return (
    <div ref={ref} role="radiogroup" aria-label={label ?? "Algae level"} className={cn("flex w-full max-w-lg flex-wrap gap-2", className)} {...props}>
      {LV.map((o, i) => {
        const on = o.id === value;
        return (
          <button key={o.id} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} onClick={() => onValueChange(o.id)}
            onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); move(i, 1); } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); move(i, -1); } }}
            className={cn("box-border min-w-[6.5rem] flex-1 appearance-none rounded-xl border bg-card px-3 py-2 text-left text-foreground active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary/10" : "border-border hover:bg-muted")}>
            <span className="block text-sm font-semibold">{on ? "\u2713 " : ""}{o.name}</span>
            <span className="block text-xs text-muted-foreground">{o.hint}</span>
          </button>
        );
      })}
    </div>
  );
});
AlgaeLevelPickerRow.displayName = "AlgaeLevelPickerRow";
