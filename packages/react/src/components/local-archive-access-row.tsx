"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Old newspapers and photos from your town, scanned and searchable. */
export interface LocalArchiveAccessRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onOpen"> {
  collectionName?: string;
  spanLabel?: string;
  itemCountLabel?: string;
  onOpen?: () => void;
}

export const LocalArchiveAccessRow = React.forwardRef<HTMLDivElement, LocalArchiveAccessRowProps>(
  function LocalArchiveAccessRow(
    {
      className,
      collectionName = "Sample Town Herald archive",
      spanLabel = "1892 to 1994",
      itemCountLabel = "41,000 pages",
      onOpen,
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
        <p className="text-sm font-medium text-foreground">{collectionName}</p>
        <dl className="mt-2 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Covers</dt>
            <dd className="text-sm font-semibold text-foreground">{spanLabel}</dd>
          </div>
          <div className="rounded-md bg-muted/50 px-1 py-1.5">
            <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Scanned</dt>
            <dd className="text-sm font-semibold text-foreground">{itemCountLabel}</dd>
          </div>
        </dl>
        <p className="mt-2 text-xs text-muted-foreground">
          Free with your library card; sign in once and it remembers you.
        </p>
        {!opened ? (
          <button
            type="button"
            onClick={() => {
              setOpened(true);
              onOpen?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Open the archive
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            Signed in. Search any name or street.
          </p>
        )}
      </div>
    );
  }
);

export default LocalArchiveAccessRow;
