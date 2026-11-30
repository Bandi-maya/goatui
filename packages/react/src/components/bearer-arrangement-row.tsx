"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Who carries: family bearers or the funeral home's own team. */
export interface BearerArrangementRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChoose"> {
  familyBearers?: string[];
  onChoose?: (choice: "family" | "team") => void;
}

export const BearerArrangementRow = React.forwardRef<HTMLDivElement, BearerArrangementRowProps>(
  function BearerArrangementRow(
    {
      className,
      familyBearers = ["James", "Michael", "Suresh", "Tom"],
      onChoose,
      ...props
    },
    ref
  ) {
    const [choice, setChoice] = React.useState<"family" | "team" | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Carrying the coffin</p>
        <div className="mt-2 space-y-1.5">
          <button
            type="button"
            aria-pressed={choice === "family"}
            onClick={() => {
              setChoice("family");
              onChoose?.("family");
            }}
            className={cn(
              "w-full rounded-md px-3 py-2 text-left text-xs transition-colors active:scale-[0.97] motion-reduce:transition-none",
              choice === "family" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
            )}
          >
            <span className="block font-medium">Family and friends</span>
            <span className={choice === "family" ? "text-primary-foreground/80" : "text-muted-foreground"}>
              {familyBearers.join(", ")}, with our staff alongside
            </span>
          </button>
          <button
            type="button"
            aria-pressed={choice === "team"}
            onClick={() => {
              setChoice("team");
              onChoose?.("team");
            }}
            className={cn(
              "w-full rounded-md px-3 py-2 text-left text-xs transition-colors active:scale-[0.97] motion-reduce:transition-none",
              choice === "team" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
            )}
          >
            <span className="block font-medium">Our own bearers</span>
            <span className={choice === "team" ? "text-primary-foreground/80" : "text-muted-foreground"}>
              Four of our trained team, in uniform
            </span>
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {choice === "family"
            ? "Thank you. We will guide the bearers on the day, step by step."
            : choice === "team"
              ? "Our team will carry. Family may walk immediately behind."
              : "Either way is an honour, and there is no wrong choice."}
        </p>
      </div>
    );
  }
);

export default BearerArrangementRow;
