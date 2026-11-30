"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, ArrowRightIcon } from "../lib/icons";

/** The we-moved card: new address, copyable, ready to send to the people who need it. */
export interface NewAddressCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onShare"> {
  addressLines?: string[];
  effectiveLabel?: string;
  onShare?: () => void;
}

export const NewAddressCard = React.forwardRef<HTMLDivElement, NewAddressCardProps>(
  function NewAddressCard(
    {
      className,
      addressLines = ["Flat 402, Sample Residency", "HSR Layout, Bengaluru 560102"],
      effectiveLabel = "from 1 Jan 2027",
      onShare,
      ...props
    },
    ref
  ) {
    const [copied, setCopied] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-primary/40 bg-primary/10 p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-xs uppercase tracking-wide text-muted-foreground">We moved {effectiveLabel}</p>
        <div className="mt-2 rounded-md border border-dashed border-border bg-card p-3">
          {addressLines.map((line) => (
            <p key={line} className="text-sm font-medium text-foreground">{line}</p>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={() => {
              setCopied(true);
              onShare?.();
            }}
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            {copied ? (
              <>
                <CheckIcon className="h-3 w-3" /> Copied
              </>
            ) : (
              "Copy address"
            )}
          </button>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            Update it once, share it anywhere <ArrowRightIcon className="h-3 w-3" />
          </span>
        </div>
      </div>
    );
  }
);

export default NewAddressCard;
