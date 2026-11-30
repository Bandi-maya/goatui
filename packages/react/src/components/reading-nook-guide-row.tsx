"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReadingNook {
  nook: string;
  detail: string;
}

/** The comfy corners worth knowing about. */
export interface ReadingNookGuideRowProps extends React.HTMLAttributes<HTMLDivElement> {
  nooks?: ReadingNook[];
}

const DEFAULT_NOOKS: ReadingNook[] = [
  { nook: "The window window-seat", detail: "sun from ten till two, best for long chapters" },
  { nook: "The fireside armchairs", detail: "two old leather chairs by the local history shelf" },
  { nook: "The courtyard bench", detail: "under the fig tree, fair weather only" },
];

export const ReadingNookGuideRow = React.forwardRef<HTMLDivElement, ReadingNookGuideRowProps>(
  function ReadingNookGuideRow({ className, nooks = DEFAULT_NOOKS, ...props }, ref) {
    const [favourite, setFavourite] = React.useState<string | null>(null);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Reading nooks</p>
        <div className="mt-2 space-y-1.5">
          {nooks.map((nook) => (
            <button
              key={nook.nook}
              type="button"
              aria-pressed={favourite === nook.nook}
              onClick={() => setFavourite(nook.nook)}
              className={cn(
                "w-full rounded-md px-3 py-2 text-left text-xs transition-colors active:scale-[0.97] motion-reduce:transition-none",
                favourite === nook.nook ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              <span className="font-medium">{nook.nook}</span>
              <span className={cn("mt-0.5 block", favourite === nook.nook ? "text-primary-foreground/80" : "text-muted-foreground")}>
                {nook.detail}
              </span>
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {favourite
            ? `${favourite} is a fine choice. First come, first settled.`
            : "Pick a favourite corner for your next visit."}
        </p>
      </div>
    );
  }
);

export default ReadingNookGuideRow;
