"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface FamilyGroupSizeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  adults?: number;
  children?: number;
  largeGroupFrom?: number;
  onChange?: (value: { adults: number; children: number }) => void;
}

const STEP = "flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-sm font-medium text-foreground transition-colors duration-150 ease-out motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50";

/** Family group size row: adults and children in the portrait, with a large group note. */
export const FamilyGroupSizeRow = React.forwardRef<HTMLDivElement, FamilyGroupSizeRowProps>(function FamilyGroupSizeRow(
  { className, adults = 2, children: kids = 2, largeGroupFrom = 7, onChange, ...props }, ref
) {
  const [a, setA] = React.useState(adults);
  const [c, setC] = React.useState(kids);
  const set = (na: number, nc: number) => { setA(na); setC(nc); onChange?.({ adults: na, children: nc }); };
  const total = a + c;
  const large = total >= largeGroupFrom;
  const line = ({ label, value, onMinus, onPlus, min }: { label: string; value: number; onMinus: () => void; onPlus: () => void; min: number }) => (
    <div key={label} className="flex items-center justify-between gap-3 py-1">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <span className="flex items-center gap-2">
        <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={onMinus} className={cn(STEP, FOCUS_RING)}>-</button>
        <span aria-live="polite" className="w-5 text-center text-sm font-semibold tabular-nums text-foreground">{value}</span>
        <button type="button" aria-label={`More ${label.toLowerCase()}`} onClick={onPlus} className={cn(STEP, FOCUS_RING)}>+</button>
      </span>
    </div>
  );
  return (
    <div ref={ref} className={cn("w-full border-b border-border py-2.5 last:border-0", className)} {...props}>
      {line({ label: "Adults", value: a, min: 1, onMinus: () => set(a - 1, c), onPlus: () => set(a + 1, c) })}
      {line({ label: "Children", value: c, min: 0, onMinus: () => set(a, c - 1), onPlus: () => set(a, c + 1) })}
      <p className={cn("mt-1 text-xs tabular-nums", large ? "font-medium text-warning" : "text-muted-foreground")}>{total} in the portrait{large ? ". Large group, a longer slot is needed" : ""}</p>
    </div>
  );
});
