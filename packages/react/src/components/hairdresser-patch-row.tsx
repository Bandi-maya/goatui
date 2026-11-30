"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HairdresserPatchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Booked clients with whether a patch test is on file. */
  clients: HairdresserPatch[];
}

export interface HairdresserPatch {
  id: string;
  /** Client as written. */
  label: string;
  /** True when a patch test is on file. */
  onFile: boolean;
}

/** A patch tests on file row. A chip for each client, ticked and solid when a test is on file and an empty chip with the word none when not, and a line in words (Patch 4 of 5 on file). States are props from the desk, nothing is advised. */
const HairdresserPatchRow = React.forwardRef<HTMLDivElement, HairdresserPatchRowProps>(({ clients, className, ...props }, ref) => {
  const n = clients.filter((c) => c.onFile).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{clients.map((c) => (<li key={c.id} className={cn("flex items-center gap-1 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold", c.onFile ? "bg-foreground text-background" : "bg-card text-foreground")}>{c.onFile ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}<span>{c.label}</span><span className="font-semibold">{c.onFile ? "on file" : "none"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{clients.length === 0 ? "Patch none booked" : `Patch ${n} of ${clients.length} on file`}</p>
    </div>
  );
});
HairdresserPatchRow.displayName = "HairdresserPatchRow";

export { HairdresserPatchRow };
