"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LockSpecRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Door or position, for example Front door. */
  door: string;
  /** Lock type, for example Euro cylinder. */
  lockType: string;
  /** Brand and model text. */
  model?: string;
  /** Size text, for example 35/45 mm. */
  size?: string;
  /** Standard or rating text from the product label. */
  rating?: string;
}

/** A lock type and spec row. The door, the lock type and the spec as a labelled list (Model, Size, Rating). Display only, every value comes from the parent and the row gives no security advice. */
const LockSpecRow = React.forwardRef<HTMLDivElement, LockSpecRowProps>(({ door, lockType, model, size, rating, className, ...props }, ref) => {
  const rows: [string, string | undefined][] = [["Model", model], ["Size", size], ["Rating", rating]];
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
      <p className="break-words text-sm font-semibold text-foreground">{door}, {lockType}</p>
      <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-xs">
        {rows.filter(([, v]) => v).map(([k, v]) => <React.Fragment key={k}><dt className="text-muted-foreground">{k}</dt><dd className="break-words text-foreground">{v}</dd></React.Fragment>)}
      </dl>
    </div>
  );
});
LockSpecRow.displayName = "LockSpecRow";

export { LockSpecRow };
