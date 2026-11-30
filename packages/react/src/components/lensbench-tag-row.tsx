"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LensbenchTagRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Number on the job tag. */
  tag: string;
  /** Number on the bag. */
  bag: string;
}

const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A tag and bag match row. Two boxes in a monospace face for the tag number and the bag number, and the result in words with a mark (Tag 214 matches bag 214, or Tag 214 does not match bag 241). The frame turns to the destructive token when they differ. Numbers are typed at the bench, nothing is looked up. */
const LensbenchTagRow = React.forwardRef<HTMLDivElement, LensbenchTagRowProps>(({ tag, bag, className, ...props }, ref) => {
  const same = tag.trim().toLowerCase() === bag.trim().toLowerCase();
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", FRAME[same ? "plain" : "destructive"], className)} {...props}>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-md border-2 border-border bg-card p-2"><span className="block text-xs text-muted-foreground">Tag</span><span className="block font-mono text-lg font-semibold text-foreground">{tag}</span></div>
        <div className="rounded-md border-2 border-border bg-card p-2"><span className="block text-xs text-muted-foreground">Bag</span><span className="block font-mono text-lg font-semibold text-foreground">{bag}</span></div>
      </div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{same ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}{same ? `Tag ${tag} matches bag ${bag}` : `Tag ${tag} does not match bag ${bag}`}</p>
    </div>
  );
});
LensbenchTagRow.displayName = "LensbenchTagRow";

export { LensbenchTagRow };
