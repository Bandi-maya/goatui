"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type PlayKind = "wet" | "dirty" | "dry" | "potty";

export interface PlayChange {
  id: string;
  /** Time as written. */
  time: string;
  /** Wet, dirty, dry or potty. */
  kind: PlayKind;
}

export interface PlayNappyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Changes and potty visits of the day, in order. */
  changes: PlayChange[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const LABEL: Record<PlayKind, string> = { wet: "Wet", dirty: "Dirty", dry: "Dry", potty: "Potty" };
const SHAPE: Record<PlayKind, string> = { wet: "rounded-full border-foreground bg-foreground", dirty: "rounded-md border-foreground bg-foreground", dry: "rounded-full border-foreground bg-card", potty: "rounded-md border-dashed border-foreground bg-card" };

/** A changes row. Each change or potty visit as a chip with the time and the kind in words (Wet, Dirty, Dry, Potty) and a small shape for each kind, and a line with the count and how many were wet or dirty (4 changes, 3 wet or dirty). Entries come from staff as props, nothing is advised. */
const PlayNappyRow = React.forwardRef<HTMLDivElement, PlayNappyRowProps>(({ changes, className, ...props }, ref) => {
  const wd = changes.filter((c) => c.kind === "wet" || c.kind === "dirty").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-wrap gap-2">
        {changes.map((c) => (
          <li key={c.id} className="inline-flex items-center gap-1 rounded-md border-2 border-border px-2 py-1 text-xs text-foreground"><span aria-hidden className={cn("block h-3 w-3 border-2", SHAPE[c.kind])} /><span className="font-semibold">{c.time}</span><span>{LABEL[c.kind]}</span></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{changes.length === 0 ? "No changes yet" : `${plural(changes.length, "change")}, ${wd} wet or dirty`}</p>
    </div>
  );
});
PlayNappyRow.displayName = "PlayNappyRow";

export { PlayNappyRow };
