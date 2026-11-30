"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface HandoverDetail {
  label: string;
  value: string;
}

/** What the new owner or landlord gets at handover, all in one note. */
export interface KeyHandoverNoteCardProps extends React.HTMLAttributes<HTMLDivElement> {
  whenLabel?: string;
  toName?: string;
  details?: HandoverDetail[];
}

export const KeyHandoverNoteCard = React.forwardRef<HTMLDivElement, KeyHandoverNoteCardProps>(
  function KeyHandoverNoteCard(
    {
      className,
      whenLabel = "31 Dec 2026, 11:00 AM",
      toName = "Mr Reddy (landlord)",
      details = [
        { label: "Keys", value: "3 sets + terrace key" },
        { label: "Meter readings", value: "photographed 30 Dec" },
        { label: "Pending dues", value: "none" },
      ],
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">Handover note</p>
        <p className="mt-1 text-xs text-muted-foreground">
          <span className="tabular-nums">{whenLabel}</span> with {toName}
        </p>
        <ul className="mt-3 space-y-1.5">
          {details.map((d) => (
            <li key={d.label} className="flex items-baseline justify-between gap-2 text-sm">
              <span className="text-muted-foreground">{d.label}</span>
              <span className="inline-flex items-center gap-1 text-foreground">
                <CheckIcon className="h-3 w-3 text-success" />
                {d.value}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 border-t border-dashed border-border pt-2 text-xs text-muted-foreground">
          Both sides sign on the phone at handover; a copy goes to email.
        </p>
      </div>
    );
  }
);

export default KeyHandoverNoteCard;
