"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface JargonTerm {
  term: string;
  plain: string;
}

/** Buying terms in plain words. */
export interface PropertyJargonRowProps extends React.HTMLAttributes<HTMLDivElement> {
  terms?: JargonTerm[];
}

const DEFAULT_TERMS: JargonTerm[] = [
  { term: "Conveyancing", plain: "The legal work of moving a home from one owner to another." },
  { term: "Gazumping", plain: "A seller taking a higher offer after accepting yours." },
  { term: "Exchange", plain: "The moment the deal becomes binding on both sides." },
  { term: "Searches", plain: "Checks on the land and area around the home." },
];

export const PropertyJargonRow = React.forwardRef<HTMLDivElement, PropertyJargonRowProps>(
  function PropertyJargonRow({ className, terms = DEFAULT_TERMS, ...props }, ref) {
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
        <p className="text-sm font-medium text-foreground">Jargon buster</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {terms.map((item) => (
            <button
              key={item.term}
              type="button"
              aria-pressed={opened === item.term}
              onClick={() => setOpened(item.term)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                opened === item.term ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {item.term}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {opened
            ? `${opened}: ${terms.find((item) => item.term === opened)?.plain}`
            : "Tap a term you have heard at the viewings for the plain version."}
        </p>
      </div>
    );
  }
);

export default PropertyJargonRow;
