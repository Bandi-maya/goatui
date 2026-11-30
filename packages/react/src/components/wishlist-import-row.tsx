"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowRightIcon, CheckIcon } from "../lib/icons";

/** Import a wishlist you already keep on a store, by link. */
export interface WishlistImportRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onImport"> {
  stores?: string[];
  onImport?: (link: string) => void;
}

export const WishlistImportRow = React.forwardRef<HTMLDivElement, WishlistImportRowProps>(
  function WishlistImportRow(
    {
      className,
      stores = ["Amazon", "Flipkart", "Myntra"],
      onImport,
      ...props
    },
    ref
  ) {
    const [link, setLink] = React.useState("");
    const [done, setDone] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="font-serif text-lg text-foreground">Bring a list you already have</p>
        <div className="mt-3 flex gap-2">
          <input
            type="url"
            value={link}
            onChange={(e) => {
              setLink(e.target.value);
              setDone(false);
            }}
            placeholder="Paste a wishlist link"
            aria-label="Wishlist link"
            className="min-w-0 flex-1 rounded-md border border-border bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground"
          />
          <button
            type="button"
            disabled={link.trim().length === 0}
            onClick={() => {
              setDone(true);
              onImport?.(link);
            }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground disabled:opacity-40"
          >
            Import <ArrowRightIcon className="h-3 w-3" />
          </button>
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-dashed border-border pt-2">
          {done ? (
            <p className="inline-flex items-center gap-1 text-xs text-success" role="status">
              <CheckIcon className="h-3 w-3" /> 14 items found, review before adding
            </p>
          ) : (
            <>
              <p className="text-xs text-muted-foreground">Works with</p>
              {stores.map((s) => (
                <span key={s} className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground">
                  {s}
                </span>
              ))}
            </>
          )}
        </div>
      </div>
    );
  }
);

export default WishlistImportRow;
