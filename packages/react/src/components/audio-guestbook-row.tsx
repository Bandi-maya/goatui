"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Leave a message on the retro phone instead of signing a book. */
export interface AudioGuestbookRowProps extends React.HTMLAttributes<HTMLDivElement> {
  phone?: string;
  note?: string;
  slots?: string[];
}

export const AudioGuestbookRow = React.forwardRef<HTMLDivElement, AudioGuestbookRowProps>(
  function AudioGuestbookRow(
    {
      className,
      phone = "a cream rotary phone by the cake table",
      note = "pick it up, wait for the beep, and leave your best advice",
      slots = ["after the ceremony", "during dinner", "late and brave"],
      ...props
    },
    ref
  ) {
    const [slot, setSlot] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Audio guest book</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            no pen required
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          Instead of a book there's {phone}: {note}.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {slots.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={slot === s}
              onClick={() => setSlot(s)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                slot === s ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {s}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {slot === null
            ? "The best messages are under a minute. Sing if you must."
            : "We'll wander over " + slot + ". The phone never judges."}
        </p>
      </div>
    );
  }
);

export default AudioGuestbookRow;
