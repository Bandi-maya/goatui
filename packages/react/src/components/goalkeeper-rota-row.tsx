"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KeeperSlot {
  week: string;
  keeper: string;
}

/** No regular keeper, so everyone takes a turn. */
export interface GoalkeeperRotaRowProps extends React.HTMLAttributes<HTMLDivElement> {
  slots?: KeeperSlot[];
  note?: string;
}

export const GoalkeeperRotaRow = React.forwardRef<HTMLDivElement, GoalkeeperRotaRowProps>(
  function GoalkeeperRotaRow(
    {
      className,
      slots = [
        { week: "This week", keeper: "Big Ade" },
        { week: "Next week", keeper: "Young Ade" },
        { week: "The week after", keeper: "whoever loses at rock-paper-scissors" },
      ],
      note = "Gloves live in the kit bag; bring your own bravery.",
      ...props
    },
    ref
  ) {
    const [volunteered, setVolunteered] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">Keeper rota</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            shared all season
          </span>
        </div>
        <ul className="mt-2 space-y-1">
          {slots.map((s) => (
            <li key={s.week} className="flex items-center justify-between gap-2 text-xs">
              <span className="text-muted-foreground">{s.week}</span>
              <span className="font-medium text-foreground">{s.keeper}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-pressed={volunteered}
          onClick={() => setVolunteered((v) => !v)}
          className={cn(
            "mt-3 rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
            volunteered ? "bg-success/10 text-success" : "bg-muted text-foreground hover:bg-muted/70"
          )}
        >
          {volunteered ? "Volunteered" : "Volunteer for a week"}
        </button>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {volunteered
            ? "Brave soul. The gaffer owes you a pint and the defence owes you several."
            : note}
        </p>
      </div>
    );
  }
);

export default GoalkeeperRotaRow;
