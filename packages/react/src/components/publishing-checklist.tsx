"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface PublishingChecklistItem { id: string; label: string; done: boolean; /** Blocks publishing while undone. */ required?: boolean }

export interface PublishingChecklistProps extends Omit<LoaderBaseProps, "children" | "onToggle"> {
  items: PublishingChecklistItem[];
  onToggle: (id: string) => void;
  onPublish?: () => void;
  publishLabel?: string;
}

/** Pre-publish checklist. Publish stays disabled until every required item is done. */
export const PublishingChecklist = React.forwardRef<HTMLDivElement, PublishingChecklistProps>(({ items, onToggle, onPublish, publishLabel = "Publish", className, label, ...props }, ref) => {
  const uid = React.useId();
  const blocking = items.filter((i) => i.required && !i.done).length;
  const done = items.filter((i) => i.done).length;
  return (
    <div ref={ref} role="group" aria-label={label ?? "Publishing checklist"} className={cn("box-border grid w-full max-w-sm gap-3 rounded-xl border border-border bg-card p-4", className)} {...props}>
      <div className="flex items-center justify-between"><span className="text-sm font-semibold text-foreground">Before you publish</span><span className="text-xs tabular-nums text-muted-foreground">{done}/{items.length}</span></div>
      <ul className="m-0 grid list-none gap-2 p-0">
        {items.map((i) => (
          <li key={i.id} className="flex items-center gap-2"><input id={`${uid}-${i.id}`} type="checkbox" checked={i.done} onChange={() => onToggle(i.id)} className="size-4 accent-primary" /><label htmlFor={`${uid}-${i.id}`} className={cn("text-sm", i.done ? "text-muted-foreground line-through" : "text-foreground")}>{i.label}{i.required && !i.done && <span className="text-destructive"> *</span>}</label></li>
        ))}
      </ul>
      <button type="button" disabled={blocking > 0} onClick={onPublish} className="h-9 appearance-none rounded-lg border-0 bg-primary px-4 text-sm font-semibold text-primary-foreground transition-transform active:scale-95 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 motion-reduce:active:scale-100">{blocking > 0 ? `${blocking} required left` : publishLabel}</button>
    </div>
  );
});
PublishingChecklist.displayName = "PublishingChecklist";
