"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KeykioskBladeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cuts since the blade was changed. */
  cuts: number;
  /** Cuts the blade is listed for. */
  limit: number;
}


/** A cutter blade row. Ten blocks filled in step with the cuts against the listed limit, and a line in words (Blade 340 of 500 cuts since change). The limit is a prop from the desk, nothing is advised. */
const KeykioskBladeRow = React.forwardRef<HTMLDivElement, KeykioskBladeRowProps>(({ cuts, limit, className, ...props }, ref) => {
  const lit = Math.min(10, Math.round((cuts / (limit || 1)) * 10));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: 10 }, (_, i) => (<span key={i} className={cn("h-6 flex-1 rounded-md border-2 border-foreground", i < lit ? "bg-foreground" : "border-dashed")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{cuts > limit ? `Blade ${cuts} cuts, ${cuts - limit} past the ${limit} limit` : `Blade ${cuts} of ${limit} cuts since change`}</p>
    </div>
  );
});
KeykioskBladeRow.displayName = "KeykioskBladeRow";

export { KeykioskBladeRow };
