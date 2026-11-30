"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SliceStyle = "whole" | "sliced" | "thick";

export interface LoafSliceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  /** Loaf name. */
  loaf: string;
  value?: SliceStyle;
  defaultValue?: SliceStyle;
  onValueChange?: (value: SliceStyle) => void;
}

const O: { id: SliceStyle; label: string; lines: number }[] = [{ id: "whole", label: "Whole", lines: 0 }, { id: "sliced", label: "Sliced", lines: 5 }, { id: "thick", label: "Thick sliced", lines: 3 }];

/** A loaf slice option row. Whole, Sliced or Thick sliced as radio chips, each with a small loaf sketch whose cut lines match the choice, and a tick on the chosen one. */
const LoafSliceRow = React.forwardRef<HTMLDivElement, LoafSliceRowProps>(({ loaf, value, defaultValue = "whole", onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<SliceStyle>(defaultValue);
  const v = value ?? inner;
  const set = (s: SliceStyle) => { if (value === undefined) setInner(s); onValueChange?.(s); };
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{loaf}</p>
      <div role="radiogroup" aria-label={`${loaf} slicing`} className="mt-2 grid grid-cols-3 gap-2">
        {O.map((o) => (
          <button key={o.id} type="button" role="radio" aria-checked={v === o.id} onClick={() => set(o.id)} className={cn("flex min-h-16 flex-col items-center justify-center gap-1 rounded-md border-2 px-2 py-2 text-xs font-semibold transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", v === o.id ? "border-foreground bg-foreground text-background" : "border-foreground text-foreground hover:bg-muted")}>
            <svg aria-hidden viewBox="0 0 40 20" className="h-5 w-10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 16V9a8 7 0 018-6h16a8 7 0 018 6v7z" />{Array.from({ length: o.lines }, (_, i) => <path key={i} d={`M${6 + ((i + 1) * 28) / (o.lines + 1)} 5v11`} />)}</svg>
            <span className="inline-flex items-center gap-1">{v === o.id && <svg aria-hidden viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{o.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
});
LoafSliceRow.displayName = "LoafSliceRow";

export { LoafSliceRow };
