"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type BinKind = "general" | "recycling" | "garden";

export interface BinCollectionDayTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  day?: string;
  bins?: BinKind[];
  note?: string;
}

const LABEL: Record<BinKind, string> = { general: "General waste", recycling: "Recycling", garden: "Garden waste" };
const TONE: Record<BinKind, string> = {
  general: "border-border bg-muted text-foreground",
  recycling: "border-primary/40 bg-primary/10 text-primary",
  garden: "border-success/40 bg-success/10 text-success",
};

/** Bin collection day tile: the next collection day and which bins to put out. */
export const BinCollectionDayTile = React.forwardRef<HTMLDivElement, BinCollectionDayTileProps>(function BinCollectionDayTile(
  { className, day = "Tuesday", bins = ["general", "recycling"], note = "Put bins out by 7 AM at the basement gate.", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-xs text-muted-foreground">Next bin collection</p>
      <p className="mt-1 text-2xl font-bold text-foreground">{day}</p>
      <ul className="mt-2 flex list-none flex-wrap gap-1 p-0">
        {bins.map((b) => (
          <li key={b} className={cn("rounded-full border px-2 py-0.5 text-xs font-medium", TONE[b])}>{LABEL[b]}</li>
        ))}
      </ul>
      <p className="mt-2 break-words text-xs text-muted-foreground">{note}</p>
    </div>
  );
});
