"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TrainerLanguage {
  trainer: string;
  languages: string;
}

/** Languages the training team speaks. */
export interface TrainerLanguagesRowProps extends React.HTMLAttributes<HTMLDivElement> {
  team?: TrainerLanguage[];
}

const DEFAULT_TEAM: TrainerLanguage[] = [
  { trainer: "Marcus", languages: "English, Polish" },
  { trainer: "Aisha", languages: "English, Urdu" },
  { trainer: "Elena", languages: "English, Spanish, Italian" },
];

export const TrainerLanguagesRow = React.forwardRef<HTMLDivElement, TrainerLanguagesRowProps>(
  function TrainerLanguagesRow({ className, team = DEFAULT_TEAM, ...props }, ref) {
    const [picked, setPicked] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Languages we train in</p>
        <div className="mt-2 space-y-1.5">
          {team.map((member) => (
            <button
              key={member.trainer}
              type="button"
              aria-pressed={picked === member.trainer}
              onClick={() => setPicked(member.trainer)}
              className={cn(
                "flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === member.trainer ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              <span>{member.trainer}</span>
              <span className={picked === member.trainer ? "text-primary-foreground/80" : "text-muted-foreground"}>
                {member.languages}
              </span>
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked
            ? `Sessions with ${picked} can run in ${team.find((member) => member.trainer === picked)?.languages}.`
            : "Ask at the desk and we will match you with someone who speaks your language."}
        </p>
      </div>
    );
  }
);

export default TrainerLanguagesRow;
