"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AuditChange { field: string; before: string; after: string }
export interface AuditLogRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  actor: string;
  /** What was done, such as "changed the role of". */
  action: string;
  target: string;
  /** Time text, such as 14:02 or 2 min ago. */
  time: string;
  /** IP or device, shown in the details. */
  origin?: string;
  changes?: readonly AuditChange[];
  defaultOpen?: boolean;
}

/** One line of an audit log: who did what to what, and when. Rows with changes fold open to a before and after list where removed values are struck and added values are marked with a plus. */
const AuditLogRow = React.forwardRef<HTMLDivElement, AuditLogRowProps>(({ actor, action, target, time, origin, changes = [], defaultOpen = false, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(defaultOpen), id = React.useId(), can = changes.length > 0 || !!origin;
  const head = (
    <>
      <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted text-xs font-semibold text-foreground">{actor.slice(0, 2).toUpperCase()}</span>
      <span className="min-w-0 flex-1 text-sm text-foreground"><b className="font-semibold">{actor}</b> {action} <b className="font-semibold">{target}</b></span>
      <time className="shrink-0 text-xs tabular-nums text-muted-foreground">{time}</time>
      {can && <svg viewBox="0 0 20 20" aria-hidden className={cn("h-4 w-4 shrink-0 text-foreground transition-transform duration-200 motion-reduce:transition-none", open && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 8l5 5 5-5" /></svg>}
    </>
  );
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card", className)} {...props}>
      {can ? <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className={cn("flex min-h-12 w-full items-center gap-3 rounded-md px-3 py-2 text-left", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>{head}</button> : <div className="flex min-h-12 items-center gap-3 px-3 py-2">{head}</div>}
      <div id={id} hidden={!open} className="border-t border-border px-3 py-2 text-sm">
        {origin && <p className="mb-2 text-xs text-muted-foreground">From {origin}</p>}
        <ul className="flex flex-col gap-1">
          {changes.map((c) => (
            <li key={c.field} className="grid grid-cols-[6rem_1fr] gap-2"><span className="text-muted-foreground">{c.field}</span><span><s className="mr-2 text-muted-foreground"><span className="sr-only">Before </span>{c.before}</s><span className="font-medium text-foreground"><span aria-hidden>+ </span><span className="sr-only">After </span>{c.after}</span></span></li>
          ))}
        </ul>
      </div>
    </div>
  );
});
AuditLogRow.displayName = "AuditLogRow";

export { AuditLogRow };
