"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PestcontrolIntakeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Requests taken by phone. */
  phone: number;
  /** Requests taken on the web form. */
  web: number;
  /** Requests taken at the counter. */
  walkIn: number;
}


/** A request sources row. One bar split in three, solid for phone, dashed for web and plain for walk-in, a key under it, and a line in words (Intake 18 requests, phone 11, web 5, walk-in 2). Counts are props from the desk, nothing is advised. */
const PestcontrolIntakeRow = React.forwardRef<HTMLDivElement, PestcontrolIntakeRowProps>(({ phone, web, walkIn, className, ...props }, ref) => {
  const total = phone + web + walkIn;
  const w = (n: number) => `${total === 0 ? 0 : (n / total) * 100}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex h-5 overflow-hidden rounded-md border-2 border-foreground">
        <span className="bg-foreground" style={{ width: w(phone) }} />
        <span className="border-x-2 border-dashed border-foreground" style={{ width: w(web) }} />
        <span className="flex-1" />
      </div>
      <div aria-hidden className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs font-bold tabular-nums text-foreground">
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-md border-2 border-foreground bg-foreground" />{`phone ${phone}`}</span>
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-md border-2 border-foreground bg-card" />{`web ${web}`}</span>
        <span className="flex items-center gap-1"><span className="h-3 w-3 rounded-full border-2 border-foreground bg-card" />{`walk-in ${walkIn}`}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Intake ${total} ${total === 1 ? "request" : "requests"}, phone ${phone}, web ${web}, walk-in ${walkIn}`}</p>
    </div>
  );
});
PestcontrolIntakeRow.displayName = "PestcontrolIntakeRow";

export { PestcontrolIntakeRow };
