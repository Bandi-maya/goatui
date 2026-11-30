"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Command {
  id: string;
  label: string;
  level: number; // 0-5
}

const DEFAULT_COMMANDS: Command[] = [
  { id: "sit", label: "Sit", level: 5 },
  { id: "stay", label: "Stay", level: 4 },
  { id: "recall", label: "Come when called", level: 2 },
];

/** Training progress per command with 5-dot levels. */
export interface TrainingProgressCardProps extends React.HTMLAttributes<HTMLDivElement> {
  petName?: string;
  trainer?: string;
  commands?: Command[];
}

export const TrainingProgressCard = React.forwardRef<HTMLDivElement, TrainingProgressCardProps>(
  function TrainingProgressCard(
    { className, petName = "Bruno", trainer = "K9 Academy", commands = DEFAULT_COMMANDS, ...props },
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
        <h4 className="font-serif text-lg text-foreground">Training progress</h4>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {petName} · {trainer}
        </p>
        <div className="mt-3 border-t border-dashed border-border" />
        <ul className="mt-3 space-y-2.5">
          {commands.map((c) => (
            <li key={c.id} className="flex items-center justify-between gap-3 text-sm">
              <span className="text-foreground">{c.label}</span>
              <span
                role="meter"
                aria-valuemin={0}
                aria-valuemax={5}
                aria-valuenow={c.level}
                aria-label={`${c.label}: level ${c.level} of 5`}
                className="inline-flex items-center gap-1"
              >
                {[1, 2, 3, 4, 5].map((i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-1.5 w-5 rounded-full",
                      i <= c.level ? "bg-primary" : "bg-border"
                    )}
                  />
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);

export default TrainingProgressCard;
