"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export type EventTypeTone = "primary" | "success" | "warning" | "destructive";

export interface EventTypeCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClick" | "title"> {
  title?: string;
  /** Minutes. */
  duration?: number;
  tone?: EventTypeTone;
  /** e.g. "One-on-one" or "Group". */
  kind?: string;
  price?: string;
  onClick?: () => void;
}

const DOT: Record<EventTypeTone, string> = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
};

/** Event type card with color, duration and kind, like a bookable meeting type. */
export const EventTypeCard = React.forwardRef<HTMLDivElement, EventTypeCardProps>(function EventTypeCard(
  { className, title = "Intro call", duration = 30, tone = "primary", kind = "One-on-one", price, onClick, ...props }, ref
) {
  const inner = (
    <>
      <span className={cn("size-2.5 shrink-0 rounded-full", DOT[tone])} aria-hidden="true" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-foreground">{title}</span>
        <span className="mt-0.5 block text-xs tabular-nums text-muted-foreground">
          {duration} min · {kind}
          {price ? ` · ${price}` : ""}
        </span>
      </span>
      {onClick && (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </>
  );
  const cls = cn("flex w-full max-w-sm items-center gap-3 rounded-xl border border-border bg-card p-4 text-left", className);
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
