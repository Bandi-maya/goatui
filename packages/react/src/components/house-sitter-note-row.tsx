"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HouseNote {
  id: string;
  label: string;
  detail: string;
}

/** Overnight notes about the house itself: alarm, plants, mail. */
export interface HouseSitterNoteRowProps
  extends React.HTMLAttributes<HTMLDivElement> {
  notes?: HouseNote[];
}

const DEFAULT_NOTES: HouseNote[] = [
  { id: "alarm", label: "Alarm", detail: "Code 4021, arms at night" },
  { id: "plants", label: "Plants", detail: "Water the ferns Wednesday" },
  { id: "mail", label: "Mail", detail: "Bring in parcels, leave letters" },
];

export const HouseSitterNoteRow = React.forwardRef<HTMLDivElement, HouseSitterNoteRowProps>(
  function HouseSitterNoteRow({ className, notes = DEFAULT_NOTES, ...props }, ref) {
    const [open, setOpen] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">House notes for the sitter</p>
        <ul className="mt-2 space-y-1.5">
          {notes.map((n) => {
            const isOpen = open === n.id;
            return (
              <li key={n.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : n.id)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-md border px-2.5 py-1.5 text-xs transition-colors",
                    isOpen
                      ? "border-primary/40 bg-primary/10 text-foreground"
                      : "border-border bg-transparent text-muted-foreground hover:bg-muted"
                  )}
                >
                  <span className="font-medium">{n.label}</span>
                  <span className="tabular-nums">{isOpen ? "Hide" : "Show"}</span>
                </button>
                {isOpen && (
                  <p className="mt-1 rounded-md bg-muted px-2.5 py-1.5 text-xs text-muted-foreground">
                    {n.detail}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open
            ? `${notes.find((n) => n.id === open)?.label}: ${notes.find((n) => n.id === open)?.detail}`
            : "Tap a note to read it. Only sitters on an active booking see these."}
        </p>
      </div>
    );
  }
);

export default HouseSitterNoteRow;
