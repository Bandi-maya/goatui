"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SewfixBobbinRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Metres of thread left on the bobbin. */
  leftM: number;
  /** Metres of thread on a full bobbin. */
  fullM: number;
}


/** A bobbin thread row. A bar filled to the thread left against a full bobbin and a line in words (Bobbin 18 m of 50 m, 36% left). The share is the metres left over a full bobbin, rounded. Metres are props from the bench, nothing is advised. */
const SewfixBobbinRow = React.forwardRef<HTMLDivElement, SewfixBobbinRowProps>(({ leftM, fullM, className, ...props }, ref) => {
  const pct = fullM > 0 ? Math.min(100, Math.round((leftM / fullM) * 100)) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="h-4 w-full overflow-hidden rounded-md border-2 border-foreground bg-card"><span className="block h-full bg-foreground" style={{ width: `${pct}%` }} /></div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Bobbin ${leftM} m of ${fullM} m, ${pct}% left`}</p>
    </div>
  );
});
SewfixBobbinRow.displayName = "SewfixBobbinRow";

export { SewfixBobbinRow };
