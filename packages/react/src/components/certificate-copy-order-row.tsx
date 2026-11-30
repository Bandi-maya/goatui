"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MinusIcon, PlusIcon } from "../lib/icons";

const CERT_TYPES = ["Birth", "Marriage", "Death"] as const;

/** Order official certificate copies from the register office. */
export interface CertificateCopyOrderRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onOrder"> {
  priceEach?: number;
  onOrder?: (certType: string, copies: number) => void;
}

export const CertificateCopyOrderRow = React.forwardRef<HTMLDivElement, CertificateCopyOrderRowProps>(
  function CertificateCopyOrderRow({ className, priceEach = 12.5, onOrder, ...props }, ref) {
    const [certType, setCertType] = React.useState<(typeof CERT_TYPES)[number]>("Birth");
    const [copies, setCopies] = React.useState(1);
    const [ordered, setOrdered] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Certificate copies</p>
        <div className="mt-2 flex gap-1.5">
          {CERT_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              aria-pressed={certType === type}
              disabled={ordered}
              onClick={() => setCertType(type)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] disabled:opacity-40 motion-reduce:transition-none",
                certType === type ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/70"
              )}
            >
              {type}
            </button>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Copies at £{priceEach.toFixed(2)}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="One fewer copy"
              disabled={ordered || copies === 1}
              onClick={() => setCopies((c) => Math.max(1, c - 1))}
              className="rounded-md border border-border bg-card p-1.5 text-foreground transition-colors hover:bg-muted active:scale-[0.97] disabled:opacity-40 motion-reduce:transition-none"
            >
              <MinusIcon className="h-3.5 w-3.5" aria-hidden />
            </button>
            <span className="min-w-6 text-center text-sm font-semibold tabular-nums text-foreground">{copies}</span>
            <button
              type="button"
              aria-label="One more copy"
              disabled={ordered}
              onClick={() => setCopies((c) => c + 1)}
              className="rounded-md border border-border bg-card p-1.5 text-foreground transition-colors hover:bg-muted active:scale-[0.97] disabled:opacity-40 motion-reduce:transition-none"
            >
              <PlusIcon className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
        </div>
        {!ordered && (
          <button
            type="button"
            onClick={() => {
              setOrdered(true);
              onOrder?.(certType, copies);
            }}
            className="mt-3 w-full rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none"
          >
            Order for £{(priceEach * copies).toFixed(2)}
          </button>
        )}
        <p role="status" aria-live="polite" className="mt-2 text-center text-xs text-muted-foreground">
          {ordered
            ? `${copies} ${certType.toLowerCase()} certificate${copies > 1 ? "s" : ""} ordered. Posted first class within five days.`
            : "Official copies from the register office."}
        </p>
      </div>
    );
  }
);

export default CertificateCopyOrderRow;
