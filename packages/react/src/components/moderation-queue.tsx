"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, TrashIcon } from "../lib/icons";

export interface ModerationItem {
  id: string;
  kind: string;
  excerpt: string;
  reporter: string;
  reason: string;
}

export interface ModerationQueueProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items?: ModerationItem[];
  title?: string;
  onChange?: (items: ModerationItem[]) => void;
}

const DEFAULT_ITEMS: ModerationItem[] = [
  { id: "m1", kind: "Review", excerpt: "Total scam, avoid this place at all costs...", reporter: "user_482", reason: "Spam" },
  { id: "m2", kind: "Comment", excerpt: "DM me for cheap followers...", reporter: "user_917", reason: "Self-promotion" },
  { id: "m3", kind: "Photo", excerpt: "Before/after kitchen shot", reporter: "user_103", reason: "Off-topic" },
];

const ModerationQueue = React.forwardRef<HTMLDivElement, ModerationQueueProps>(
  ({ className, items: itemsProp, title = "Review queue", onChange, ...props }, ref) => {
    const [inner, setInner] = React.useState<ModerationItem[]>(DEFAULT_ITEMS);
    const items = itemsProp ?? inner;

    const settle = (id: string) => {
      const next = items.filter((i) => i.id !== id);
      if (itemsProp === undefined) setInner(next);
      onChange?.(next);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mb-2 flex items-baseline justify-between gap-2">
          <h3 className="font-serif text-lg text-foreground">{title}</h3>
          <p className="text-xs tabular-nums text-muted-foreground">{items.length} to review</p>
        </div>
        <ul className="divide-y divide-dashed divide-border">
          {items.map((i) => (
            <li key={i.id} className="py-2.5">
              <div className="flex items-center gap-2">
                <span className="rounded bg-muted px-1.5 text-[11px] text-muted-foreground">{i.kind}</span>
                <span className="text-[11px] text-warning">{i.reason}</span>
                <span className="ml-auto text-[11px] text-muted-foreground">{i.reporter}</span>
              </div>
              <p className="mt-1 truncate text-sm text-foreground">{i.excerpt}</p>
              <div className="mt-1.5 flex gap-1">
                <button
                  type="button"
                  onClick={() => settle(i.id)}
                  className="flex min-h-11 items-center gap-1 rounded px-2 text-xs text-success transition-colors duration-150 hover:bg-success/10"
                >
                  <CheckIcon className="h-3.5 w-3.5" />
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => settle(i.id)}
                  className="flex min-h-11 items-center gap-1 rounded px-2 text-xs text-destructive transition-colors duration-150 hover:bg-destructive/10"
                >
                  <TrashIcon className="h-3.5 w-3.5" />
                  Remove
                </button>
              </div>
            </li>
          ))}
          {items.length === 0 && (
            <li className="py-4 text-center text-sm text-muted-foreground">Queue is clear</li>
          )}
        </ul>
      </div>
    );
  }
);
ModerationQueue.displayName = "ModerationQueue";

export { ModerationQueue };
