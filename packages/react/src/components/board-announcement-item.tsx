"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface BoardAnnouncementItemProps extends Omit<LoaderBaseProps, "children" | "title"> {
  title: string;
  body: string;
  audience: string;
  author: string;
  date: string;
  pinned?: boolean;
  /** Characters shown before Read more. */
  previewLength?: number;
}

/** School board announcement. Long text collapses to a preview with Read more. Pinned items show a Pinned tag. */
export const BoardAnnouncementItem = React.forwardRef<HTMLDivElement, BoardAnnouncementItemProps>(({ title, body, audience, author, date, pinned, previewLength = 120, className, label, ...props }, ref) => {
  const [open, setOpen] = React.useState(false);
  const long = body.length > previewLength;
  return (
    <article ref={ref} aria-label={label ?? title} className={cn("box-border grid w-full max-w-md gap-1.5 rounded-xl border bg-card p-3", pinned ? "border-primary/40" : "border-border", className)} {...props}>
      <div className="flex items-center gap-2">{pinned && <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-semibold text-primary">Pinned</span>}<span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">{audience}</span></div>
      <h3 className="m-0 text-sm font-semibold text-foreground">{title}</h3>
      <p className="m-0 text-sm text-foreground/90">{open || !long ? body : body.slice(0, previewLength).trimEnd() + "..."}</p>
      {long && <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="w-fit appearance-none border-0 bg-transparent p-0 text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{open ? "Show less" : "Read more"}</button>}
      <p className="m-0 text-[11px] text-muted-foreground">{author}, {date}</p>
    </article>
  );
});
BoardAnnouncementItem.displayName = "BoardAnnouncementItem";
