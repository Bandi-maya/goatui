"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ThemeNight {
  when: string;
  theme: string;
}

/** Which Thursdays are themed. */
export interface QuizThemeNightsRowProps extends React.HTMLAttributes<HTMLDivElement> {
  nights?: ThemeNight[];
  note?: string;
  /** Pre-picked night index for demos; null starts unpicked. */
  initialPick?: number | null;
}

export const QuizThemeNightsRow = React.forwardRef<HTMLDivElement, QuizThemeNightsRowProps>(
  function QuizThemeNightsRow(
    {
      className,
      nights = [
        { when: "First Thursday", theme: "the music round, start to finish" },
        { when: "Last Thursday", theme: "film night, popcorn on the tables" },
        { when: "The ones between", theme: "general knowledge, all comers" },
      ],
      note = "fancy dress is optional but always rewarded",
      initialPick = 0,
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState<number | null>(initialPick);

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
          <p className="text-sm font-medium text-foreground">Theme nights</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            every Thursday
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {nights.map((n, i) => (
            <button
              key={n.when}
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === i ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {n.when}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked === null
            ? "Pick a Thursday to see its theme. " + note + "."
            : nights[picked].when + " is " + nights[picked].theme + "."}
        </p>
      </div>
    );
  }
);

export default QuizThemeNightsRow;
