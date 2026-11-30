"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface GroupedEditFeedRowProps extends Omit<LoaderBaseProps, "children"> {
  author: string;
  /** Verb phrase such as "edited". */
  action: string;
  target: string;
  /** Number of edits grouped into this row. */
  count: number;
  time: string;
  /** Edit summaries shown when expanded. */
  edits?: string[];
}

/** Activity row that groups consecutive edits. Press to expand the list. */
export const GroupedEditFeedRow = React.forwardRef<HTMLDivElement, GroupedEditFeedRowProps>(({ author, action, target, count, time, edits = [], className, label, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();
  const can = edits.length > 0 && count > 1;
  return (
    <div ref={ref} role="listitem" aria-label={label} className={cn("box-border grid w-full gap-1.5", className)} {...props}>
      <div className="flex items-baseline gap-2 text-sm"><span className="min-w-0 flex-1 text-foreground"><strong className="font-semibold">{author}</strong> {action} <span className="font-medium">{target}</span>{count > 1 && <span className="text-muted-foreground"> {count} times</span>}</span><span className="shrink-0 text-xs tabular-nums text-muted-foreground">{time}</span></div>
      {can && <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className="justify-self-start appearance-none rounded-md border-0 bg-transparent p-0 text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{open ? "Hide edits" : `Show ${edits.length} edits`}</button>}
      {can && open && <ul id={id} className="m-0 grid list-none gap-1 border-0 p-0 pl-3 text-xs text-muted-foreground">{edits.map((e, i) => <li key={i}>{e}</li>)}</ul>}
    </div>
  );
});
GroupedEditFeedRow.displayName = "GroupedEditFeedRow";
