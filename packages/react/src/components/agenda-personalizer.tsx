"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck, IconPlus } from "../lib/sections";

export interface AgendaItem {
  id: string;
  time: string;
  title: string;
  track?: string;
}

export interface AgendaPersonalizerProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  "aria-label": string;
  title?: string;
  items: AgendaItem[];
  addedIds?: string[];
  defaultAddedIds?: string[];
  onAddedChange?: (ids: string[]) => void;
  myAgendaLabel?: string;
}

/** Schedule personalizer: plus-to-add rows build a personal agenda with a live count. */
const AgendaPersonalizer = React.forwardRef<HTMLElement, AgendaPersonalizerProps>(
  ({ className, "aria-label": ariaLabel, title = "Schedule", items, addedIds, defaultAddedIds = [], onAddedChange, myAgendaLabel = "My agenda", ...props }, ref) => {
    const [inner, setInner] = React.useState<string[]>(defaultAddedIds);
    const added = addedIds ?? inner;
    const toggle = (id: string) => {
      const next = added.includes(id) ? added.filter((a) => a !== id) : [...added, id];
      if (addedIds === undefined) setInner(next);
      onAddedChange?.(next);
    };
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>
            <span aria-live="polite" className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold tabular-nums text-primary">
              {myAgendaLabel}: {added.length}
            </span>
          </div>
          <ul className="mt-5 divide-y divide-border border-y border-border">
            {items.map((item) => {
              const on = added.includes(item.id);
              return (
                <li key={item.id} className="flex items-center gap-3 py-3">
                  <span className="w-14 shrink-0 text-xs tabular-nums text-muted-foreground">{item.time}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">{item.title}</span>
                    {item.track && <span className="text-xs text-muted-foreground">{item.track}</span>}
                  </span>
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-label={on ? `Remove ${item.title} from my agenda` : `Add ${item.title} to my agenda`}
                    onClick={() => toggle(item.id)}
                    className={cn(
                      "inline-flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      on ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-muted"
                    )}
                  >
                    {on ? <IconCheck size={16} /> : <IconPlus size={16} />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    );
  }
);
AgendaPersonalizer.displayName = "AgendaPersonalizer";

export { AgendaPersonalizer };
