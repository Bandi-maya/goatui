"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RinkhireTagsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tag checks at the counter. */
  tags: RinkhireTag[];
}

export interface RinkhireTag {
  id: string;
  /** Tag as written. */
  label: string;
  /** Whether the tag is matched. */
  matched: boolean;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A counter tags row. One chip for each tag with a tick when matched and a ring when not yet, and a line in words (2 of 3 tags matched, or All 3 tags matched). States are props from the counter, nothing is advised. */
const RinkhireTagsRow = React.forwardRef<HTMLDivElement, RinkhireTagsRowProps>(({ tags, className, ...props }, ref) => {
  const n = tags.filter((c) => c.matched).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul className="flex flex-wrap gap-1">{tags.map((c) => (<li key={c.id} className={cn("inline-flex items-center gap-2 rounded-md border-2 px-2 py-1 text-xs font-semibold text-foreground", c.matched ? "border-foreground" : "border-dashed border-border")}>{c.matched ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{`${c.label}, ${c.matched ? "matched" : "not matched"}`}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n === tags.length ? `All ${plural(tags.length, "tag")} matched` : `${n} of ${plural(tags.length, "tag")} matched`}</p>
    </div>
  );
});
RinkhireTagsRow.displayName = "RinkhireTagsRow";

export { RinkhireTagsRow };
