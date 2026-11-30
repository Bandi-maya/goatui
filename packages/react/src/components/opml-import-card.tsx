"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { DownloadIcon } from "../lib/icons";

/** Import podcast subscriptions from another app via OPML. */
export interface OpmlImportCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onImport"> {
  fromApp?: string;
  showCount?: number;
  onImport?: () => void;
}

export const OpmlImportCard = React.forwardRef<HTMLDivElement, OpmlImportCardProps>(
  function OpmlImportCard(
    { className, fromApp = "Pocket Casts", showCount = 23, onImport, ...props },
    ref
  ) {
    const [state, setState] = React.useState<"idle" | "done">("idle");

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
            aria-hidden="true"
          >
            <DownloadIcon className="h-4 w-4" />
          </span>
          <div>
            <h4 className="font-serif text-lg text-foreground">Bring your shows</h4>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Import an OPML export from {fromApp}.
            </p>
          </div>
        </div>
        {state === "done" ? (
          <p role="status" className="mt-3 rounded-md bg-success/10 px-3 py-2 text-sm text-success tabular-nums">
            Imported {showCount} shows. New episodes will appear in your feed.
          </p>
        ) : (
          <button
            type="button"
            onClick={() => {
              setState("done");
              onImport?.();
            }}
            className="mt-3 w-full rounded-md border border-dashed border-border bg-transparent px-3 py-3 text-sm text-muted-foreground"
          >
            Choose .opml file
          </button>
        )}
      </div>
    );
  }
);

export default OpmlImportCard;
