"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnDryingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Piece as written, for example Tall mug. */
  piece: string;
  /** Drying stages in order, for example Wet, Leather hard, Bone dry. */
  stages: string[];
  /** Current stage, from 0. */
  stageIndex: number;
  /** Day in the current stage, from the parent. */
  day?: number;
  /** Usual days in the current stage, from the parent. */
  usualDays?: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A drying stage row. The piece, one segment for each drying stage (solid for done, heavy outline for the current stage, dashed for to come), the stages listed with Done, Now or Next in words, and a line that names the stage and the day in it (Leather hard, day 2 of about 4). The stage and days are props, nothing is advised. */
const KilnDryingRow = React.forwardRef<HTMLDivElement, KilnDryingRowProps>(({ piece, stages, stageIndex, day, usualDays, className, ...props }, ref) => {
  const cur = stages[stageIndex];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{piece}</p>
      <div aria-hidden className="mt-2 flex gap-1">{stages.map((s, i) => <span key={s} className={cn("block h-2 flex-1 rounded-md border-2", i < stageIndex ? "border-foreground bg-foreground" : i === stageIndex ? "border-primary bg-primary" : "border-dashed border-border bg-card")} />)}</div>
      <ol className="mt-2 flex flex-col gap-0.5">{stages.map((s, i) => <li key={s} className="flex items-center justify-between text-xs text-foreground"><span className={i === stageIndex ? "font-semibold" : undefined}>{s}</span><span className="text-muted-foreground">{i < stageIndex ? "Done" : i === stageIndex ? "Now" : "Next"}</span></li>)}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{cur}{day ? `, day ${day}${usualDays ? ` of about ${usualDays}` : ""}` : ""}</p>
    </div>
  );
});
KilnDryingRow.displayName = "KilnDryingRow";

export { KilnDryingRow };
