"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface AgendaItemRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onClick"> {
  /** "09:30" 24h. */
  start?: string;
  /** Minutes. */
  duration?: number;
  title?: string;
  presenter?: string;
  /** The meeting is at this item now. */
  current?: boolean;
  done?: boolean;
  onClick?: () => void;
}

/** Agenda item row with a time box, duration and presenter. */
export const AgendaItemRow = React.forwardRef<HTMLDivElement, AgendaItemRowProps>(function AgendaItemRow(
  { className, start = "09:30", duration = 15, title = "Welcome and goals", presenter, current = false, done = false, onClick, ...props }, ref
) {
  const inner = (
    <>
      <span
        className={cn(
          "flex w-14 shrink-0 flex-col items-center rounded-lg border px-1 py-1.5",
          current ? "border-primary bg-primary/5" : "border-border bg-muted/40"
        )}
      >
        <span className={cn("font-mono text-[12px] font-semibold tabular-nums", current ? "text-primary" : "text-foreground")}>{start}</span>
        <span className="text-[10px] tabular-nums text-muted-foreground">{duration}m</span>
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn("block break-words text-sm font-medium", done ? "text-muted-foreground line-through" : "text-foreground")}>{title}</span>
        {presenter && <span className="block text-xs text-muted-foreground">{presenter}</span>}
      </span>
      {current && <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">Now</span>}
    </>
  );
  const cls = cn("flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left", done && "opacity-70", className);
  if (onClick) {
    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} type="button" onClick={onClick} className={cn(cls, "hover:bg-muted/40", FOCUS_RING)} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
        {inner}
      </button>
    );
  }
  return (
    <div ref={ref} className={cls} {...props}>
      {inner}
    </div>
  );
});
