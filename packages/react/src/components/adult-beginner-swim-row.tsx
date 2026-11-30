"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** It is never too late: beginner sessions for grown-ups. */
export interface AdultBeginnerSwimRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onEnquire"> {
  course?: string;
  when?: string;
  teacherNote?: string;
  onEnquire?: () => void;
}

export const AdultBeginnerSwimRow = React.forwardRef<HTMLDivElement, AdultBeginnerSwimRowProps>(
  function AdultBeginnerSwimRow(
    {
      className,
      course = "Swim from scratch",
      when = "Monday evenings, 7 PM, six weeks",
      teacherNote = "A teacher stays in the water with you the whole course.",
      onEnquire,
      ...props
    },
    ref
  ) {
    const [enquired, setEnquired] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{course}</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">
            {when}
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">
          A third of our learners are adults. Nobody is watched, nobody is hurried.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{teacherNote}</p>
        {!enquired && (
          <button
            type="button"
            onClick={() => {
              setEnquired(true);
              onEnquire?.();
            }}
            className="mt-3 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Ask about a place
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {enquired
            ? "Enquiry sent. The swim school calls back within two working days."
            : "Courses restart each half term; you can join part-way."}
        </p>
      </div>
    );
  }
);

export default AdultBeginnerSwimRow;
