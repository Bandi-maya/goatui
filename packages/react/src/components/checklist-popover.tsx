"use client";

import * as React from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { KitIcon } from "../lib/accordion-kit";
import { cn } from "../lib/utils";

export interface ChecklistPopoverItem {
  id: string;
  label: string;
}

export interface ChecklistPopoverProps {
  items: readonly ChecklistPopoverItem[];
  /** Controlled list of completed ids. */
  done?: readonly string[];
  defaultDone?: readonly string[];
  onDoneChange?: (done: string[]) => void;
  title?: string;
  className?: string;
}

/** Trigger with a progress ring that opens a tick-off setup checklist. */
function ChecklistPopover({ items, done, defaultDone = [], onDoneChange, title = "Setup", className }: ChecklistPopoverProps) {
  const [inner, setInner] = React.useState<string[]>([...defaultDone]);
  const list = done ? [...done] : inner;
  const pct = items.length ? list.length / items.length : 0;
  const R = 9;
  const C = 2 * Math.PI * R;
  const toggle = (id: string) => {
    const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
    if (!done) setInner(next);
    onDoneChange?.(next);
  };
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn("flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm font-medium transition-[transform,background-color] hover:bg-muted active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="-rotate-90">
            <circle cx="10" cy="10" r={R} fill="none" strokeWidth="2.5" className="stroke-muted" />
            <circle cx="10" cy="10" r={R} fill="none" strokeWidth="2.5" strokeLinecap="round" className="stroke-primary transition-[stroke-dashoffset] duration-300 ease-out motion-reduce:transition-none" strokeDasharray={C} strokeDashoffset={C * (1 - pct)} />
          </svg>
          {title}, {list.length}/{items.length}
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-60 p-1">
        <ul>
          {items.map((it) => {
            const on = list.includes(it.id);
            return (
              <li key={it.id}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={on}
                  onClick={() => toggle(it.id)}
                  className="flex min-h-11 w-full items-center gap-2 rounded-md px-2 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  <span aria-hidden="true" className={cn("flex size-4 shrink-0 items-center justify-center rounded-full border", on ? "border-primary bg-primary text-primary-foreground" : "border-input")}>
                    {on && <KitIcon name="check" size={10} />}
                  </span>
                  <span className={cn("flex-1 text-sm", on && "text-muted-foreground line-through")}>{it.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <p role="status" className="border-t border-border px-2 py-1.5 text-xs text-muted-foreground">
          {pct === 1 ? "All done." : `${items.length - list.length} left to finish.`}
        </p>
      </PopoverContent>
    </Popover>
  );
}

export { ChecklistPopover };
