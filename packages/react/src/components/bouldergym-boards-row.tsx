"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BouldergymBoardsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Training boards with whether each is in use. */
  boards: BouldergymBoard[];
}

export interface BouldergymBoard {
  id: string;
  /** Board as written, such as Hang. */
  label: string;
  /** True when the board is in use. */
  inUse: boolean;
}

/** A training boards row. A slab tile for each board with its name, solid with the word in use or an outline with the word free, and a line in words (Boards 2 of 3 in use). States are props from the desk, nothing is advised. */
const BouldergymBoardsRow = React.forwardRef<HTMLDivElement, BouldergymBoardsRowProps>(({ boards, className, ...props }, ref) => {
  const n = boards.filter((b) => b.inUse).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{boards.map((b) => (<li key={b.id} className={cn("flex w-20 flex-col items-center rounded-md border-2 border-foreground py-2 text-xs font-bold", b.inUse ? "bg-foreground text-background" : "bg-card text-foreground")}><span>{b.label}</span><span className="font-semibold">{b.inUse ? "in use" : "free"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{boards.length === 0 ? "Boards none listed" : `Boards ${n} of ${boards.length} in use`}</p>
    </div>
  );
});
BouldergymBoardsRow.displayName = "BouldergymBoardsRow";

export { BouldergymBoardsRow };
