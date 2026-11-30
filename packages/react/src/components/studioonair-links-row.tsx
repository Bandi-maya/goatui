"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioonairLinksRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Outside broadcast links. */
  links: StudioonairLink[];
}

export interface StudioonairLink {
  id: string;
  /** Link as written. */
  label: string;
  /** Whether the link is up. */
  up: boolean;
}

/** An outside broadcast links row. One line for each link with signal bars, full for up and a single dashed bar for down, and the state as a word, and a line in words (Links 3 of 4 up, 1 down). States are props from the desk, nothing is advised. */
const StudioonairLinksRow = React.forwardRef<HTMLDivElement, StudioonairLinksRowProps>(({ links, className, ...props }, ref) => {
  const n = links.filter((l) => l.up).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{links.map((l) => (<li key={l.id} className="flex items-center gap-2 text-xs font-semibold text-foreground"><span aria-hidden className="flex h-4 items-end gap-0.5">{[1, 2, 3, 4].map((b) => (<span key={b} style={{ height: `${b * 25}%` }} className={cn("w-1.5 border-2 border-foreground", l.up ? "bg-foreground" : "border-dashed bg-card")} />))}</span><span className="flex-1">{l.label}</span><span className="inline-flex items-center gap-1">{l.up ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{l.up ? "up" : "down"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Links ${n} of ${links.length} up, ${links.length - n} down`}</p>
    </div>
  );
});
StudioonairLinksRow.displayName = "StudioonairLinksRow";

export { StudioonairLinksRow };
