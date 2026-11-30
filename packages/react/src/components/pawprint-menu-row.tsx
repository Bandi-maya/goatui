"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawprintMenuRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Services with the bookings for each. */
  services: PawprintService[];
}

export interface PawprintService {
  id: string;
  /** Service as written, such as Bath. */
  label: string;
  /** Bookings for this service. */
  booked: number;
}

/** A services mix row. One bar split by the share of each service with its name in its part, alternate parts solid and outline, and a line in words (Menu 3 services, 9 booked, most Bath). Counts are props from the desk, display only, nothing is advised. */
const PawprintMenuRow = React.forwardRef<HTMLDivElement, PawprintMenuRowProps>(({ services, className, ...props }, ref) => {
  const total = services.reduce((a, s) => a + s.booked, 0);
  const top = Math.max(0, ...services.map((s) => s.booked));
  const most = services.find((s) => s.booked === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex overflow-hidden rounded-md border-2 border-foreground text-xs font-bold tabular-nums">{services.map((s, i) => (<li key={s.id} className={cn("flex min-w-0 flex-col items-center py-2", i % 2 === 0 ? "bg-foreground text-background" : "bg-card text-foreground")} style={{ flexGrow: Math.max(s.booked, 1), flexBasis: 0 }}><span>{s.booked}</span><span className="max-w-full truncate px-1">{s.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{services.length === 0 || !most || total === 0 ? "Menu none booked" : `Menu ${services.length} ${services.length === 1 ? "service" : "services"}, ${total} booked, most ${most.label}`}</p>
    </div>
  );
});
PawprintMenuRow.displayName = "PawprintMenuRow";

export { PawprintMenuRow };
