"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CalendarIcon } from "../lib/icons";

export interface Occasion {
  id: string;
  person: string;
  label: string;
  dateLabel: string;
  ideasSaved?: number;
}

/** Upcoming occasions across your people, with how many ideas you have saved for each. */
export interface OccasionListRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onOpen"> {
  occasions?: Occasion[];
  onOpen?: (id: string) => void;
}

export const OccasionListRow = React.forwardRef<HTMLDivElement, OccasionListRowProps>(
  function OccasionListRow(
    {
      className,
      occasions = [
        { id: "o1", person: "Amma", label: "Birthday", dateLabel: "14 Dec", ideasSaved: 3 },
        { id: "o2", person: "Karthik", label: "Anniversary", dateLabel: "2 Jan", ideasSaved: 0 },
        { id: "o3", person: "Priya", label: "Housewarming", dateLabel: "18 Jan", ideasSaved: 1 },
      ],
      onOpen,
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
        <div className="flex items-center gap-2">
          <CalendarIcon className="h-4 w-4 text-primary" />
          <p className="font-serif text-lg text-foreground">Coming up</p>
        </div>
        <ul className="mt-3 space-y-1.5">
          {occasions.map((occ) => (
            <li key={occ.id}>
              <button
                type="button"
                onClick={() => onOpen?.(occ.id)}
                className="flex w-full items-center gap-3 rounded-md border border-transparent bg-transparent px-2 py-1.5 text-left transition-colors hover:border-border"
              >
                <span className="w-14 shrink-0 text-xs text-muted-foreground tabular-nums">{occ.dateLabel}</span>
                <span className="min-w-0 flex-1 truncate text-sm text-foreground">
                  <span className="font-medium">{occ.person}</span> - {occ.label}
                </span>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-xs tabular-nums",
                    (occ.ideasSaved ?? 0) > 0
                      ? "bg-success/10 text-success"
                      : "bg-warning/10 text-warning"
                  )}
                >
                  {(occ.ideasSaved ?? 0) > 0 ? `${occ.ideasSaved} ideas` : "no ideas yet"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);

export default OccasionListRow;
