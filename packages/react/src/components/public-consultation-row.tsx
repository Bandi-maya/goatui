"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** A live council consultation you can still respond to. */
export interface PublicConsultationRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRespond"> {
  title?: string;
  topic?: string;
  closesAt?: string;
  responsesSoFar?: number;
  onRespond?: () => void;
}

export const PublicConsultationRow = React.forwardRef<HTMLDivElement, PublicConsultationRowProps>(
  function PublicConsultationRow(
    {
      className,
      title = "Elm Road safe streets scheme",
      topic = "Highways",
      closesAt = "9 December",
      responsesSoFar = 212,
      onRespond,
      ...props
    },
    ref
  ) {
    const [responded, setResponded] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Have your say</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              responded ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
            )}
          >
            {responded ? "Response sent" : `Closes ${closesAt}`}
          </span>
        </div>
        <p className="mt-1 text-sm text-foreground">{title}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {topic} consultation, {responsesSoFar.toLocaleString()} responses so far
        </p>
        {!responded && (
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setResponded(true);
                onRespond?.();
              }}
              className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
            >
              Support
            </button>
            <button
              type="button"
              onClick={() => {
                setResponded(true);
                onRespond?.();
              }}
              className="rounded-md bg-muted px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted/70 active:scale-[0.97] motion-reduce:transition-none"
            >
              Object
            </button>
          </div>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {responded
            ? "Response recorded. The summary goes to committee with the count."
            : "One tap registers your view; a longer comment is optional."}
        </p>
      </div>
    );
  }
);

export default PublicConsultationRow;
