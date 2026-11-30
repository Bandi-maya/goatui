"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InkdeskRemindRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bookings with the state of their reminder. */
  items: InkdeskReminder[];
}

export interface InkdeskReminder {
  id: string;
  /** Client as written. */
  name: string;
  /** When the reminder goes or went, as written. */
  when: string;
  /** State from the log. */
  state: "sent" | "due" | "failed";
}
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A reminder state row. Each booking with when the reminder goes and its state in words with a mark (Sent with a tick, Due with a ring, Not delivered with a cross and a destructive frame), and a line that counts them (2 of 4 sent, 1 not delivered). States come from the message log, nothing is sent. */
const InkdeskRemindRow = React.forwardRef<HTMLDivElement, InkdeskRemindRowProps>(({ items, className, ...props }, ref) => {
  const sent = items.filter((i) => i.state === "sent").length;
  const failed = items.filter((i) => i.state === "failed").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {items.map((i) => (
          <li key={i.id} className={cn("flex items-center justify-between gap-3 rounded-md border-2 bg-card p-3", FRAME[i.state === "failed" ? "destructive" : "plain"])}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{i.name}</span><span className="block text-xs text-muted-foreground">{i.when}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{i.state === "sent" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : i.state === "failed" ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{i.state === "sent" ? "Sent" : i.state === "failed" ? "Not delivered" : "Due"}</span>
          </li>))}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{`${sent} of ${items.length} sent${failed ? `, ${failed} not delivered` : ""}`}</p>
    </div>
  );
});
InkdeskRemindRow.displayName = "InkdeskRemindRow";

export { InkdeskRemindRow };
