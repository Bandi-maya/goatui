"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RecyclingItem {
  name: string;
  bin: string;
  note: string;
}

/** Pick an item, learn which bin or box it goes in. */
export interface RecyclingSortingGuideRowProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: RecyclingItem[];
}

const DEFAULT_ITEMS: RecyclingItem[] = [
  { name: "Pizza box", bin: "Grey general waste", note: "Grease stops it recycling." },
  { name: "Milk bottle", bin: "Blue mixed recycling", note: "Rinse and squash, lid on." },
  { name: "Grass cuttings", bin: "Green garden waste", note: "No soil or stones." },
  { name: "Broken mug", bin: "Grey general waste", note: "Ceramics are not glass." },
];

export const RecyclingSortingGuideRow = React.forwardRef<HTMLDivElement, RecyclingSortingGuideRowProps>(
  function RecyclingSortingGuideRow({ className, items = DEFAULT_ITEMS, ...props }, ref) {
    const [picked, setPicked] = React.useState<string | null>(null);
    const current = items.find((item) => item.name === picked) ?? null;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Which bin does it go in?</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {items.map((item) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={picked === item.name}
              onClick={() => setPicked(item.name)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === item.name ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {item.name}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {current ? (
            <>
              <span className="font-medium text-success">{current.bin}.</span> {current.note}
            </>
          ) : (
            "Tap an item to see where it goes in this borough."
          )}
        </p>
      </div>
    );
  }
);

export default RecyclingSortingGuideRow;
