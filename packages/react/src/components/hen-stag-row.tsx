"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HenStagPlan {
  title: string;
  when: string;
  where: string;
  organiser: string;
}

/** The hen and the stag: dates, cities and who to badger. */
export interface HenStagRowProps extends React.HTMLAttributes<HTMLDivElement> {
  hen?: HenStagPlan;
  stag?: HenStagPlan;
}

export const HenStagRow = React.forwardRef<HTMLDivElement, HenStagRowProps>(
  function HenStagRow(
    {
      className,
      hen = {
        title: "The hen",
        when: "first weekend of May",
        where: "Bath, two nights",
        organiser: "Asha, the bride's sister",
      },
      stag = {
        title: "The stag",
        when: "the same weekend",
        where: "a cottage in the Peaks",
        organiser: "Dan, the best man",
      },
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState<"hen" | "stag" | null>(null);

    const plan = picked === "hen" ? hen : stag;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Hen and stag</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {([["hen", hen], ["stag", stag]] as const).map(([key, p]) => (
            <div key={key} className="rounded-md bg-muted p-2.5">
              <p className="text-sm font-medium text-foreground">{p.title}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {p.when} · {p.where}
              </p>
              <button
                type="button"
                aria-pressed={picked === key}
                onClick={() => setPicked(key)}
                className={cn(
                  "mt-2 rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                  picked === key
                    ? "bg-primary/10 text-primary"
                    : "bg-card text-foreground hover:bg-muted/70"
                )}
              >
                Ask about {key === "hen" ? "the hen do" : "the stag do"}
              </button>
            </div>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked === null
            ? "Both weekends are low-key and pay-your-own-way."
            : plan.organiser + " sorts " + (picked === "hen" ? "the hen" : "the stag") + ". One message and you're in the chat."}
        </p>
      </div>
    );
  }
);

export default HenStagRow;
