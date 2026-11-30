"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OwnerReplyProps extends React.HTMLAttributes<HTMLElement> {
  owner: string;
  /** Short label beside the name. */
  role?: string;
  date?: string;
  body: string;
  /** Longer replies are cut to this many characters with a Show more button. */
  maxChars?: number;
}

/** A reply from the business under a review: a rule at the left, a role tag, and long text that expands. */
const OwnerReply = React.forwardRef<HTMLElement, OwnerReplyProps>(({ owner, role = "Owner", date, body, maxChars = 140, className, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const long = body.length > maxChars;
  const id = React.useId();
  return (
    <aside ref={ref} aria-label={"Reply from " + owner} className={cn("mt-3 rounded-2xl bg-muted/60 p-3 pl-4", className)} {...props}>
      <p className="m-0 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground"><span className="font-semibold text-foreground">{owner}</span><span className="rounded-full border border-border px-2 py-0.5">{role}</span>{date && <span>{date}</span>}</p>
      <p id={id} className="m-0 mt-1.5 text-sm leading-relaxed text-foreground">{long && !open ? body.slice(0, maxChars).trimEnd() + "…" : body}</p>
      {long && <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="mt-1 inline-flex h-11 items-center rounded-full px-2 text-sm font-medium text-foreground underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:underline">{open ? "Show less" : "Show more"}</button>}
    </aside>
  );
});
OwnerReply.displayName = "OwnerReply";
export { OwnerReply };
