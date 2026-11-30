"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ThankYouReminderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Who to thank. */
  person: string;
  /** Interview text, for example Tue 12 Mar, first round. */
  interview: string;
  /** Hours until it is due, negative if overdue. */
  hoursLeft: number;
  sent?: boolean;
  onDraft?: () => void;
  onMarkSent?: () => void;
}

/** A thank you note reminder. The person and interview, a due line in words (Due in 5 h, Overdue by 3 h, Sent), a heavy border when overdue, and Draft note and Mark sent buttons that go away once sent. */
const ThankYouReminderRow = React.forwardRef<HTMLDivElement, ThankYouReminderRowProps>(({ person, interview, hoursLeft, sent = false, onDraft, onMarkSent, className, ...props }, ref) => {
  const late = !sent && hoursLeft < 0, due = sent ? "Sent" : late ? `Overdue by ${Math.abs(hoursLeft)} h` : `Due in ${hoursLeft} h`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border p-3", late ? "border-2 border-dashed border-foreground" : "border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">Thank {person}</p>
      <p className="text-xs text-muted-foreground">{interview}</p>
      <p className="mt-1 text-xs font-semibold text-foreground">{sent && <svg aria-hidden viewBox="0 0 20 20" className="mr-1 inline h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{late && <span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>}{due}</p>
      {!sent && <div className="mt-2 flex gap-2"><button type="button" onClick={onDraft} className="min-h-10 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Draft note</button><button type="button" onClick={onMarkSent} className="min-h-10 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Mark sent</button></div>}
    </div>
  );
});
ThankYouReminderRow.displayName = "ThankYouReminderRow";

export { ThankYouReminderRow };
