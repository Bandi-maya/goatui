"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** A quiet room for anyone needing a breather. */
export interface QuietRoomRowProps extends React.HTMLAttributes<HTMLDivElement> {
  room?: string;
  note?: string;
  directions?: string;
}

export const QuietRoomRow = React.forwardRef<HTMLDivElement, QuietRoomRowProps>(
  function QuietRoomRow(
    {
      className,
      room = "the old dairy, just past the loos",
      note = "low lights, a sofa and a kettle",
      directions = "Through the arch by the bar, left at the coats, second door on the right.",
      ...props
    },
    ref
  ) {
    const [open, setOpen] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Quiet room</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            all day
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          If it all gets a bit much, there's {room}: {note}.
        </p>
        {open ? <p className="mt-2 text-sm text-foreground">{directions}</p> : null}
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="mt-3 rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
        >
          {open ? "Got it, thanks" : "Where do I find it?"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open
            ? "There's a sign on the door. Help yourself, no need to ask."
            : "A breather room, for anyone who needs the volume down."}
        </p>
      </div>
    );
  }
);

export default QuietRoomRow;
