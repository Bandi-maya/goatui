"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Shareable guest entry code with expiry. */
export interface GuestAccessCodeCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRegenerate"> {
  guestName?: string;
  code?: string;
  expiresLabel?: string;
  onRegenerate?: () => void;
}

export const GuestAccessCodeCard = React.forwardRef<HTMLDivElement, GuestAccessCodeCardProps>(
  function GuestAccessCodeCard(
    {
      className,
      guestName = "Meera (cleaner)",
      code = "4821",
      expiresLabel = "today at 6 PM",
      onRegenerate,
      ...props
    },
    ref
  ) {
    const [copied, setCopied] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Guest access</h4>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {guestName} · expires {expiresLabel}
        </p>
        <div className="mt-3 flex items-center justify-center gap-2 rounded-md border border-dashed border-border py-3">
          {code.split("").map((ch, i) => (
            <span
              key={i}
              className="flex h-10 w-9 items-center justify-center rounded-md bg-primary/10 text-lg font-semibold text-foreground tabular-nums"
            >
              {ch}
            </span>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={() => setCopied(true)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-primary bg-primary px-3 py-2 text-xs font-medium text-primary-foreground"
          >
            {copied ? (
              <>
                <CheckIcon className="h-3.5 w-3.5" aria-hidden="true" /> Copied
              </>
            ) : (
              "Copy code"
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setCopied(false);
              onRegenerate?.();
            }}
            className="rounded-md border border-border bg-transparent px-3 py-2 text-xs font-medium text-foreground"
          >
            New code
          </button>
        </div>
      </div>
    );
  }
);

export default GuestAccessCodeCard;
