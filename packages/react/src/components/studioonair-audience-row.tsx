"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioonairAudienceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Listeners by channel. */
  channels: StudioonairChannel[];
}

export interface StudioonairChannel {
  id: string;
  /** Channel as written. */
  label: string;
  /** Listeners now. */
  listeners: number;
}

/** A listeners by channel row. A cell for each channel with the count large and the channel name under it, and a line in words (Audience FM 120, Online 85, 205 listening). Counts are props from the desk, nothing is advised. */
const StudioonairAudienceRow = React.forwardRef<HTMLDivElement, StudioonairAudienceRowProps>(({ channels, className, ...props }, ref) => {
  const total = channels.reduce((a, c) => a + c.listeners, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-1.5">{channels.map((c) => (<li key={c.id} className="flex-1 rounded-md border-2 border-foreground px-2 py-1 text-center text-foreground"><p className="text-lg font-bold tabular-nums">{c.listeners}</p><p className="text-xs font-semibold">{c.label}</p></li>))}<li className="flex-1 rounded-md border-2 border-foreground bg-foreground px-2 py-1 text-center text-card"><p className="text-lg font-bold tabular-nums">{total}</p><p className="text-xs font-semibold">total</p></li></ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Audience ${channels.map((c) => `${c.label} ${c.listeners}`).join(", ")}, ${total} listening`}</p>
    </div>
  );
});
StudioonairAudienceRow.displayName = "StudioonairAudienceRow";

export { StudioonairAudienceRow };
