"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TicketPriority = "low" | "normal" | "high" | "urgent";
export interface TicketQueueRowProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  ticketId: string;
  subject: string;
  requester: string;
  priority?: TicketPriority;
  /** Deadline for the first reply, in epoch milliseconds. */
  dueAt: number;
  /** Fixed clock for tests and previews. Without it the row ticks every 30 seconds. */
  now?: number;
  /** Called when the row is pressed. */
  onOpenTicket?: (ticketId: string) => void;
}

/** Text for a service level timer: "2h 15m left", "45m left" or "Breached 10m ago". */
export function formatSla(ms: number) {
  const m = Math.floor(Math.abs(ms) / 60000);
  const t = m >= 60 ? Math.floor(m / 60) + "h " + (m % 60) + "m" : m + "m";
  return ms < 0 ? "Breached " + t + " ago" : t + " left";
}
const dot: Record<TicketPriority, string> = { low: "bg-muted-foreground/50", normal: "bg-sky-500", high: "bg-amber-500", urgent: "bg-red-500" };

/** One row of a support queue: priority dot, subject, requester and a service level timer that turns amber under an hour and red once breached. */
const TicketQueueRow = React.forwardRef<HTMLElement, TicketQueueRowProps>(({ ticketId, subject, requester, priority = "normal", dueAt, now, onOpenTicket, className, ...props }, ref) => {
  const [tick, setTick] = React.useState(() => Date.now());
  React.useEffect(() => { if (now !== undefined) return; const t = setInterval(() => setTick(Date.now()), 30000); return () => clearInterval(t); }, [now]);
  const left = dueAt - (now ?? tick);
  const tone = left < 0 ? "bg-red-500/15 text-red-600" : left < 3600000 ? "bg-amber-500/15 text-amber-600" : "bg-muted text-muted-foreground";
  return (
    <article ref={ref} className={cn("w-[34rem] max-w-full", className)} {...props}>
      <button type="button" onClick={() => onOpenTicket?.(ticketId)} className="flex min-h-14 w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-border bg-card px-4 py-2 text-left transition-[background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">
        <span aria-hidden className={cn("h-2.5 w-2.5 shrink-0 rounded-full", dot[priority])} />
        <span className="sr-only">{priority} priority</span>
        <span className="min-w-0 flex-1 basis-44"><span className="block truncate text-sm font-medium text-foreground">{subject}</span><span className="block truncate text-xs text-muted-foreground">#{ticketId} from {requester}</span></span>
        <span className={cn("ml-5 shrink-0 rounded-full px-2.5 py-1 text-xs font-medium tabular-nums sm:ml-0", tone)}>{formatSla(left)}</span>
      </button>
    </article>
  );
});
TicketQueueRow.displayName = "TicketQueueRow";
export { TicketQueueRow };
