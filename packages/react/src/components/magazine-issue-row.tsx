"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** The newest issue of a magazine, ready to read in the app. */
export interface MagazineIssueRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRead"> {
  magazineName?: string;
  issueLabel?: string;
  pagesCount?: number;
  onRead?: () => void;
}

export const MagazineIssueRow = React.forwardRef<HTMLDivElement, MagazineIssueRowProps>(
  function MagazineIssueRow(
    {
      className,
      magazineName = "Sample Monthly",
      issueLabel = "December issue",
      pagesCount = 84,
      onRead,
      ...props
    },
    ref
  ) {
    const [opened, setOpened] = React.useState(false);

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
          <p className="text-sm font-medium text-foreground">{magazineName}</p>
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-medium text-success">
            No waitlist
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {issueLabel}, {pagesCount} pages. Magazines never count against your loan limit.
        </p>
        {!opened ? (
          <button
            type="button"
            onClick={() => {
              setOpened(true);
              onRead?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Read now
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            Opened in the reader. Back issues stay available.
          </p>
        )}
      </div>
    );
  }
);

export default MagazineIssueRow;
