"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { tone, type GoatTone } from "../lib/gallery-utils";

export interface StackChip {
  id: string;
  label: string;
  tone?: GoatTone;
}
export interface EventChipStackProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onSelect"> {
  chips: StackChip[];
  /** Chips shown before the overflow button. */
  max?: number;
  onChipClick?: (chip: StackChip) => void;
  /** Text for the overflow button. */
  moreText?: (hidden: number) => string;
}

/** Stack of event chips for one calendar day. Extra chips collapse into a "+n more" button that expands the list. */
const EventChipStack = React.forwardRef<HTMLUListElement, EventChipStackProps>(
  ({ chips, max = 3, onChipClick, moreText = (n) => `+${n} more`, className, ...props }, ref) => {
    const [open, setOpen] = React.useState(false);
    const shown = open ? chips : chips.slice(0, max);
    const hidden = chips.length - max;
    return (
      <ul ref={ref} className={cn("grid gap-1", className)} {...props}>
        {shown.map((c) => (
          <li key={c.id}>
            <button type="button" onClick={() => onChipClick?.(c)} className="flex w-full items-center gap-1.5 truncate rounded px-1.5 py-0.5 text-left text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" style={{ background: tone(c.tone ?? "primary", 0.14) }}>
              <span aria-hidden className="size-1.5 shrink-0 rounded-full" style={{ background: tone(c.tone ?? "primary") }} />
              <span className="truncate">{c.label}</span>
            </button>
          </li>
        ))}
        {hidden > 0 ? (
          <li>
            <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="rounded px-1.5 py-0.5 text-xs text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {open ? "Show less" : moreText(hidden)}
            </button>
          </li>
        ) : null}
      </ul>
    );
  }
);
EventChipStack.displayName = "EventChipStack";
export { EventChipStack };
