import * as React from "react";
import { cn } from "../lib/utils";

export interface EmptyInboxStatePropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** A short tip shown in a quiet box. */
  tip?: React.ReactNode;
  action?: React.ReactNode;
}

/** Inbox zero state: a check mark, a message, an optional tip and an action. */
const EmptyInboxStateWorker = React.forwardRef<HTMLDivElement, EmptyInboxStatePropsWorker>(
  ({ title = "You're all caught up", description = "New messages will show up here.", tip, action, className, ...props }, ref) => (
    <div ref={ref} role="status" className={cn("grid justify-items-center gap-2 px-6 py-12 text-center", className)} {...props}>
      <svg aria-hidden width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground"><path d="M6 28l5-16h26l5 16v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" /><path d="M6 28h11a7 7 0 0 0 14 0h11" /></svg>
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="max-w-xs text-sm text-muted-foreground">{description}</p>
      {tip ? <p className="mt-2 max-w-xs rounded-md bg-muted px-3 py-2 text-xs text-muted-foreground"><span className="font-semibold text-foreground">Tip: </span>{tip}</p> : null}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  )
);
EmptyInboxStateWorker.displayName = "EmptyInboxStateWorker";
export { EmptyInboxStateWorker };
