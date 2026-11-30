"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SowingStage = "sow" | "plant" | "harvest";

export interface SowingMonthStripProps extends React.HTMLAttributes<HTMLDivElement> {
  crop: string;
  /** Month numbers 1 to 12 for each stage. */
  sow?: readonly number[];
  plant?: readonly number[];
  harvest?: readonly number[];
  /** Current month 1 to 12, marked on the strip. */
  now?: number;
}

const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const FULL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MARK: Record<SowingStage, string> = { sow: "S", plant: "P", harvest: "H" };
const NAME: Record<SowingStage, string> = { sow: "sow", plant: "plant out", harvest: "harvest" };

/** Twelve month cells for one crop. A cell carries the letter S, P or H for sowing, planting out and harvest, so the stage is never colour alone. The current month is outlined and a line below names what to do now. */
const SowingMonthStrip = React.forwardRef<HTMLDivElement, SowingMonthStripProps>(({ crop, sow = [], plant = [], harvest = [], now, className, ...props }, ref) => {
  const stageOf = (m: number): SowingStage | undefined => (harvest.includes(m) ? "harvest" : plant.includes(m) ? "plant" : sow.includes(m) ? "sow" : undefined);
  const nowStage = now ? stageOf(now) : undefined;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{crop}</p>
      <ol className="mt-2 grid grid-cols-12 gap-0.5">
        {MONTHS.map((m, i) => {
          const s = stageOf(i + 1);
          return (
            <li key={i} aria-label={`${FULL[i]}: ${s ? NAME[s] : "nothing"}`} className="flex flex-col items-center gap-0.5">
              <span aria-hidden className={cn("flex h-8 w-full items-center justify-center rounded-md border-2 text-xs font-semibold", s ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground", now === i + 1 && "ring-2 ring-foreground ring-offset-1 ring-offset-card")}>{s ? MARK[s] : ""}</span>
              <span aria-hidden className={cn("text-xs", now === i + 1 ? "font-semibold text-foreground" : "text-muted-foreground")}>{m}</span>
            </li>
          );
        })}
      </ol>
      <p className="mt-2 text-xs text-muted-foreground"><span className="font-semibold text-foreground">S</span> sow, <span className="font-semibold text-foreground">P</span> plant out, <span className="font-semibold text-foreground">H</span> harvest.{now ? ` ${FULL[now - 1]}: ${nowStage ? `time to ${NAME[nowStage]}.` : "nothing to do."}` : ""}</p>
    </div>
  );
});
SowingMonthStrip.displayName = "SowingMonthStrip";

export { SowingMonthStrip };
