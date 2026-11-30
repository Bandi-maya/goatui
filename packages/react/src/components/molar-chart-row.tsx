"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type MolarMark = "filled" | "watch" | "missing";

export interface MolarTooth {
  /** Tooth number from 1 to 32. */
  n: number;
  /** Mark noted by the dentist. */
  mark: MolarMark;
}

export interface MolarChartRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Teeth with a mark. Unmarked teeth are shown plain. */
  teeth: MolarTooth[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const LABEL: Record<MolarMark, string> = { filled: "filled", watch: "watched", missing: "missing" };
const LOOK: Record<MolarMark, string> = { filled: "border-foreground bg-foreground text-background", watch: "border-dashed border-foreground bg-card text-foreground", missing: "border-border bg-muted text-muted-foreground line-through" };
const UP = Array.from({ length: 16 }, (_, i) => i + 1);
const LOW = Array.from({ length: 16 }, (_, i) => 32 - i);

/** A tooth chart row. Numbered teeth, 1 to 16 then 32 down to 17, marked by the dentist as filled (solid), watched (dashed) or missing (struck through), each with its word for screen readers, and a legend. A line counts the marked teeth (3 of 32 teeth marked). Marks are props, nothing is diagnosed or advised. */
const MolarChartRow = React.forwardRef<HTMLDivElement, MolarChartRowProps>(({ teeth, className, ...props }, ref) => {
  const get = (n: number) => teeth.find((t) => t.n === n)?.mark;
  const row = (list: number[]) => (
    <ul className="grid grid-cols-8 gap-1">{list.map((n) => { const m = get(n); return <li key={n} className={cn("flex h-7 items-center justify-center rounded-md border-2 text-[10px] font-semibold", m ? LOOK[m] : "border-border bg-card text-foreground")}>{n}{m && <span className="sr-only">, {LABEL[m]}</span>}</li>; })}</ul>
  );
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex flex-col gap-2">{row(UP)}{row(LOW)}</div>
      <p className="mt-2 text-xs text-muted-foreground">Solid filled, dashed watched, struck through missing</p>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{teeth.length} of 32 teeth marked</p>
    </div>
  );
});
MolarChartRow.displayName = "MolarChartRow";

export { MolarChartRow };
