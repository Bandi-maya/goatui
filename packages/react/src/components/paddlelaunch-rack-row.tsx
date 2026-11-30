"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PaddlelaunchRackRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Craft on the rack by kind. */
  kinds: PaddlelaunchKind[];
}

export interface PaddlelaunchKind {
  id: string;
  /** Kind as written. */
  label: string;
  /** Craft of the kind on the rack. */
  count: number;
}

/** A rack by kind row. One bar per kind sized by its count and a line in words (Kayak 8, Board 6, Canoe 2, 16 craft). Counts are props from the desk, nothing is advised. */
const PaddlelaunchRackRow = React.forwardRef<HTMLDivElement, PaddlelaunchRackRowProps>(({ kinds, className, ...props }, ref) => {
  const total = kinds.reduce((a, k) => a + k.count, 0);
  const most = Math.max(...kinds.map((k) => k.count), 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-col gap-1">{kinds.map((k) => (<span key={k.id} className="block h-2.5 rounded-md border-2 border-foreground bg-foreground" style={{ width: `${Math.max(6, (k.count / most) * 100)}%` }} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${kinds.map((k) => `${k.label} ${k.count}`).join(", ")}, ${total} craft`}</p>
    </div>
  );
});
PaddlelaunchRackRow.displayName = "PaddlelaunchRackRow";

export { PaddlelaunchRackRow };
