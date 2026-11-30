"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KilnroomOwnersRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Members with pieces in the kiln. */
  owners: KilnroomOwner[];
}

export interface KilnroomOwner {
  id: string;
  /** Member as written. */
  label: string;
  /** Pieces in the kiln. */
  pieces: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A kiln owners row. One line for each member with an initials badge, the name and the piece count, and a line in words (Owners 3 members, 14 pieces). Counts are props from the desk, nothing is advised. */
const KilnroomOwnersRow = React.forwardRef<HTMLDivElement, KilnroomOwnersRowProps>(({ owners, className, ...props }, ref) => {
  const total = owners.reduce((a, o) => a + o.pieces, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-col gap-1">{owners.map((o) => (<li key={o.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span className="flex h-6 w-6 items-center justify-center rounded-md border-2 border-foreground bg-foreground text-xs font-bold text-card">{o.label.slice(0, 1).toUpperCase()}</span><span className="flex-1">{o.label}</span><span className="tabular-nums">{plural(o.pieces, "piece")}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Owners ${plural(owners.length, "member")}, ${plural(total, "piece")}`}</p>
    </div>
  );
});
KilnroomOwnersRow.displayName = "KilnroomOwnersRow";

export { KilnroomOwnersRow };
