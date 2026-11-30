"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PhotoboothBaysRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Depot shelf bays with their state. */
  bays: PhotoboothBay[];
}

export interface PhotoboothBay {
  id: string;
  /** Bay as written. */
  label: string;
  /** State of the bay. */
  state: "full" | "empty" | "reserved";
}

/** A depot bays row. A cell for each bay with the word full, empty or reserved, solid for full, an outline for empty and a heavy outline for reserved, and a line in words (Bays 6, 3 full, 2 empty, 1 reserved). States are props from the desk, nothing is advised. */
const PhotoboothBaysRow = React.forwardRef<HTMLDivElement, PhotoboothBaysRowProps>(({ bays, className, ...props }, ref) => {
  const c = (s: PhotoboothBay["state"]) => bays.filter((b) => b.state === s).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="grid grid-cols-3 gap-1.5">{bays.map((b) => (<li key={b.id} className={cn("flex h-12 flex-col items-center justify-center rounded-md border-2 border-foreground text-xs font-bold", b.state === "full" ? "bg-foreground text-background" : "bg-card text-foreground", b.state === "reserved" && "border-4")}><span>{b.label}</span><span className="font-semibold">{b.state}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{bays.length === 0 ? "Bays none listed" : `Bays ${bays.length}, ${c("full")} full, ${c("empty")} empty, ${c("reserved")} reserved`}</p>
    </div>
  );
});
PhotoboothBaysRow.displayName = "PhotoboothBaysRow";

export { PhotoboothBaysRow };
