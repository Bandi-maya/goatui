"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BeaconLogEntry {
  id: string;
  /** Time as written. */
  time: string;
  /** Entry as written by the keeper. */
  text: string;
}

export interface BeaconLogRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Entries of the keeper's log, earliest first. */
  entries: BeaconLogEntry[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A keeper's log row. Entries in order as a timeline, each with its time and the keeper's words, and a line counting them (3 log entries today). Entries are props, nothing is summarised or advised. */
const BeaconLogRow = React.forwardRef<HTMLDivElement, BeaconLogRowProps>(({ entries, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <ol className="flex flex-col gap-2 border-l-2 border-foreground pl-3">
      {entries.map((e) => (
        <li key={e.id} className="relative text-xs text-foreground"><span aria-hidden className="absolute -left-[19px] top-1 block h-2 w-2 rounded-full border-2 border-foreground bg-card" /><span className="font-semibold">{e.time}</span><span className="block">{e.text}</span></li>
      ))}
    </ol>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{plural(entries.length, "log entry").replace("entrys", "entries")} today</p>
  </div>
));
BeaconLogRow.displayName = "BeaconLogRow";

export { BeaconLogRow };
