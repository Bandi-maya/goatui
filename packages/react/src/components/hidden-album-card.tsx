"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { EyeOffIcon, EyeIcon } from "../lib/icons";

/** Locked hidden album with an unlock action and inline reveal. */
export interface HiddenAlbumCardProps extends React.HTMLAttributes<HTMLDivElement> {
  itemCount?: number;
  lockLabel?: string;
}

export const HiddenAlbumCard = React.forwardRef<HTMLDivElement, HiddenAlbumCardProps>(
  function HiddenAlbumCard(
    { className, itemCount = 37, lockLabel = "Locked with Face ID", ...props },
    ref
  ) {
    const [unlocked, setUnlocked] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary"
          aria-hidden="true"
        >
          {unlocked ? <EyeIcon className="h-4 w-4" /> : <EyeOffIcon className="h-4 w-4" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground">Hidden album</p>
          <p className="text-xs text-muted-foreground tabular-nums">
            {unlocked ? `${itemCount} items visible` : `${itemCount} items · ${lockLabel}`}
          </p>
        </div>
        <button
          type="button"
          aria-pressed={unlocked}
          onClick={() => setUnlocked((v) => !v)}
          className={cn(
            "shrink-0 rounded-md border px-3 py-1.5 text-xs font-medium",
            unlocked
              ? "border-border bg-transparent text-foreground"
              : "border-primary bg-primary text-primary-foreground"
          )}
        >
          {unlocked ? "Lock" : "Unlock"}
        </button>
      </div>
    );
  }
);

export default HiddenAlbumCard;
