"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BundledNote { id: string; from: string; text: string; when: string }

export interface NotificationBundleCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** App name for the group. */
  app: string;
  notes: readonly BundledNote[];
  /** How many show when collapsed. */
  collapsedCount?: number;
  onClear?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** Notifications from one app stacked into a group. Collapsed it shows the newest few with a count of the rest and a Show all button, expanded it lists them all, and Clear removes the group. */
const NotificationBundleCard = React.forwardRef<HTMLDivElement, NotificationBundleCardProps>(({ app, notes, collapsedCount = 2, onClear, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false), [gone, setGone] = React.useState(false), id = React.useId();
  if (gone) return null;
  const shown = open ? notes : notes.slice(0, collapsedCount), rest = notes.length - shown.length;
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card", className)} {...props}>
      <div className="flex items-center justify-between border-b border-border px-3 py-1.5"><p className="text-sm font-semibold text-foreground">{app}<span className="ml-2 rounded-md bg-foreground px-1.5 text-xs text-background">{notes.length}</span></p><button type="button" onClick={() => { setGone(true); onClear?.(); }} className={cn("min-h-10 rounded-md px-1 text-xs font-semibold text-foreground underline underline-offset-2", focus)}>Clear</button></div>
      <ul id={id}>{shown.map((n) => <li key={n.id} className="border-b border-border px-3 py-1.5 last:border-b-0"><div className="flex justify-between gap-2"><p className="truncate text-sm font-semibold text-foreground">{n.from}</p><p className="shrink-0 text-xs text-muted-foreground">{n.when}</p></div><p className="break-words text-sm text-foreground">{n.text}</p></li>)}</ul>
      {notes.length > collapsedCount && <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className={cn("min-h-10 w-full border-t border-border text-xs font-semibold text-foreground", focus)}>{open ? "Show fewer" : `Show all, ${rest} more`}</button>}
    </div>
  );
});
NotificationBundleCard.displayName = "NotificationBundleCard";

export { NotificationBundleCard };
