"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DuoPost {
  who: string;
  seeks: string;
}

/** Looking for a player to team up with. */
export interface MicDuoMatchRowProps extends React.HTMLAttributes<HTMLDivElement> {
  posts?: DuoPost[];
  note?: string;
}

export const MicDuoMatchRow = React.forwardRef<HTMLDivElement, MicDuoMatchRowProps>(
  function MicDuoMatchRow(
    {
      className,
      posts = [
        { who: "Esme, fiddle", seeks: "a guitarist who likes waltzes" },
        { who: "Pri, vocals", seeks: "anyone with a loop pedal" },
        { who: "Ollie, cajon", seeks: "a singer, any singer" },
      ],
      note = "the board lives by the stage door all night",
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState<number | null>(null);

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
          <p className="text-sm font-medium text-foreground">Find a player</p>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            the notice board
          </span>
        </div>
        <p className="mt-2 text-sm text-foreground">Fancy a duo? {note}.</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {posts.map((p, i) => (
            <button
              key={p.who}
              type="button"
              aria-pressed={picked === i}
              onClick={() => setPicked(i)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === i ? "bg-primary/10 text-primary" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {p.who}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked === null
            ? "Pin your own note with a pen from the bar. Old-fashioned, works."
            : posts[picked].who + " is after " + posts[picked].seeks + ". Introduce yourself at the break."}
        </p>
      </div>
    );
  }
);

export default MicDuoMatchRow;
