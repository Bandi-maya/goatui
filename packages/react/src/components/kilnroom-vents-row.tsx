"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnroomVentsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Spy holes and vents. */
  vents: KilnroomVent[];
}

export interface KilnroomVent {
  id: string;
  /** Vent as written. */
  label: string;
  /** Whether the vent is open. */
  open: boolean;
}

/** A vents row. A round mark for each vent, open as a ring and closed with a bar across it, with the state as a word, and a line in words (Vents 1 of 2 open, 1 closed). States are props from the desk, display only. */
const KilnroomVentsRow = React.forwardRef<HTMLDivElement, KilnroomVentsRowProps>(({ vents, className, ...props }, ref) => {
  const n = vents.filter((v) => v.open).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-4">{vents.map((v) => (<li key={v.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className={cn("relative inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-foreground", v.open ? "" : "bg-foreground")}>{v.open ? null : <span className="h-0.5 w-4 bg-card" />}</span><span>{v.label}</span><span>{v.open ? "open" : "closed"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Vents ${n} of ${vents.length} open, ${vents.length - n} closed`}</p>
    </div>
  );
});
KilnroomVentsRow.displayName = "KilnroomVentsRow";

export { KilnroomVentsRow };
