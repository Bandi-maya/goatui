"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LostWhereWhenRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Place text. Omit when the person is not sure. */
  place?: string;
  /** When text, for example Tuesday around 18:30. */
  when?: string;
  /** Extra note, for example On the 18:30 train to Northgate. */
  note?: string;
}

/** A where and when lost row. Two labelled lines for the place and the time, each reading Not sure when missing, and an optional note. A plain frame, values are props. */
const LostWhereWhenRow = React.forwardRef<HTMLDivElement, LostWhereWhenRowProps>(({ place, when, note, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <dl className="grid grid-cols-[4.5rem_1fr] gap-x-3 gap-y-1 text-sm"><dt className="text-xs text-muted-foreground">Where</dt><dd className="break-words font-semibold text-foreground">{place ?? "Not sure"}</dd><dt className="text-xs text-muted-foreground">When</dt><dd className="break-words font-semibold text-foreground">{when ?? "Not sure"}</dd></dl>
    {note && <p className="mt-1 break-words text-xs text-muted-foreground">{note}</p>}
  </div>
));
LostWhereWhenRow.displayName = "LostWhereWhenRow";

export { LostWhereWhenRow };
