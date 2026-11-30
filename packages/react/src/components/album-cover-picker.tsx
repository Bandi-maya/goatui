"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Pick an album's cover photo from a row of thumbnails. */
export interface AlbumCoverPickerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  albumTitle?: string;
  candidateCount?: number;
  defaultPicked?: number;
  onChange?: (index: number) => void;
}

export const AlbumCoverPicker = React.forwardRef<HTMLDivElement, AlbumCoverPickerProps>(
  function AlbumCoverPicker(
    { className, albumTitle = "Goa trip", candidateCount = 4, defaultPicked = 0, onChange, ...props },
    ref
  ) {
    const [picked, setPicked] = React.useState(defaultPicked);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Cover for {albumTitle}</p>
        <div className="mt-2.5 grid grid-cols-4 gap-1.5">
          {Array.from({ length: candidateCount }, (_, i) => {
            const active = picked === i;
            return (
              <button
                key={i}
                type="button"
                aria-pressed={active}
                aria-label={`Cover option ${i + 1}`}
                onClick={() => {
                  setPicked(i);
                  onChange?.(i);
                }}
                className={cn(
                  "relative aspect-[4/3] rounded-sm bg-gradient-to-br transition-shadow",
                  ["from-primary/30 to-warning/30", "from-success/30 to-primary/30", "from-warning/30 to-destructive/20", "from-primary/30 to-success/30"][i % 4],
                  active && "ring-2 ring-primary"
                )}
              >
                {active && (
                  <span className="absolute bottom-0.5 right-0.5 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <CheckIcon className="h-2 w-2" aria-hidden="true" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);

export default AlbumCoverPicker;
