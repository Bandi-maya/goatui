"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";

export interface EditingLock {
  holder: string;
  section: string;
  since: string;
}

export interface EditingLockBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  lock?: EditingLock;
  onTakeOver?: () => void;
  onDismiss?: () => void;
}

const DEFAULT_LOCK: EditingLock = {
  holder: "Asha Rao",
  section: "Pricing table",
  since: "4m",
};

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

const EditingLockBanner = React.forwardRef<HTMLDivElement, EditingLockBannerProps>(
  ({ className, lock = DEFAULT_LOCK, onTakeOver, onDismiss, ...props }, ref) => {
    const [dismissed, setDismissed] = React.useState(false);
    if (dismissed) return null;
    return (
      <div
        ref={ref}
        role="status"
        className={cn(
          "w-full max-w-full rounded-md border border-warning/30 bg-warning/5 p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-warning/10 text-[11px] font-semibold text-warning"
            aria-hidden
          >
            {initials(lock.holder)}
          </span>
          <p className="min-w-0 flex-1 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{lock.holder}</span> is editing{" "}
            <span className="font-medium text-foreground">{lock.section}</span> (for {lock.since}). Your changes
            to this section wait until they finish.
          </p>
          <button
            type="button"
            onClick={onTakeOver}
            className="shrink-0 rounded-md border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
          >
            Take over
          </button>
          <button
            type="button"
            aria-label="Dismiss editing notice"
            onClick={() => {
              setDismissed(true);
              onDismiss?.();
            }}
            className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <XIcon className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
    );
  }
);
EditingLockBanner.displayName = "EditingLockBanner";

export { EditingLockBanner };
