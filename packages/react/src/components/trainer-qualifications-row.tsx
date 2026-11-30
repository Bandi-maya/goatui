"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Qualification {
  letters: string;
  means: string;
}

/** What the letters after their names mean. */
export interface TrainerQualificationsRowProps extends React.HTMLAttributes<HTMLDivElement> {
  qualifications?: Qualification[];
}

const DEFAULT_QUALIFICATIONS: Qualification[] = [
  { letters: "Level 3 PT", means: "the standard personal training certificate in the UK" },
  { letters: "GP referral", means: "trained to work with clients sent by their doctor" },
  { letters: "Pre and postnatal", means: "extra training for pregnancy and after birth" },
];

export const TrainerQualificationsRow = React.forwardRef<HTMLDivElement, TrainerQualificationsRowProps>(
  function TrainerQualificationsRow({ className, qualifications = DEFAULT_QUALIFICATIONS, ...props }, ref) {
    const [opened, setOpened] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">The letters after their names</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {qualifications.map((qualification) => (
            <button
              key={qualification.letters}
              type="button"
              aria-pressed={opened === qualification.letters}
              onClick={() => setOpened(qualification.letters)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                opened === qualification.letters ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {qualification.letters}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {opened
            ? `${opened}: ${qualifications.find((qualification) => qualification.letters === opened)?.means}.`
            : "Every trainer's certificate hangs framed behind the desk."}
        </p>
      </div>
    );
  }
);

export default TrainerQualificationsRow;
