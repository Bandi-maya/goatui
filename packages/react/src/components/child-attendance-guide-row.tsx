"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronDownIcon } from "../lib/icons";

/** Plain guidance for children attending the funeral. */
export interface ChildAttendanceGuideRowProps extends React.HTMLAttributes<HTMLDivElement> {
  tips?: string[];
}

const DEFAULT_TIPS = [
  "Use clear words: died, not gone to sleep.",
  "Let them choose whether to come, and change their mind.",
  "Give them a small job, like placing a drawing.",
  "A trusted adult who is less upset can sit with them.",
];

export const ChildAttendanceGuideRow = React.forwardRef<HTMLDivElement, ChildAttendanceGuideRowProps>(
  function ChildAttendanceGuideRow({ className, tips = DEFAULT_TIPS, ...props }, ref) {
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
        <p className="text-sm font-medium text-foreground">Children at the funeral</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Children are welcome at every part of the day, for as long or as little as suits them.
        </p>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="mt-3 flex items-center gap-1.5 rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
        >
          <ChevronDownIcon className={cn("h-3.5 w-3.5 transition-transform motion-reduce:transition-none", open && "rotate-180")} aria-hidden />
          {open ? "Hide the guidance" : "Guidance for parents"}
        </button>
        <div role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {open ? (
            <ul className="space-y-1">
              {tips.map((tip) => (
                <li key={tip} className="rounded-md bg-muted px-2 py-1.5">
                  {tip}
                </li>
              ))}
            </ul>
          ) : (
            "Four plain suggestions from the child bereavement charity we work with."
          )}
        </div>
      </div>
    );
  }
);

export default ChildAttendanceGuideRow;
