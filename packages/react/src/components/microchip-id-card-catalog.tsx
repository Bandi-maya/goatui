"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

/** Microchip ID card with chip number, registry and a verify action. */
export interface MicrochipIdCardPropsCatalog
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onVerify"> {
  petName?: string;
  chipNumber?: string;
  registry?: string;
  registeredOn?: string;
  onVerify?: () => void;
}

export const MicrochipIdCardCatalog = React.forwardRef<HTMLDivElement, MicrochipIdCardPropsCatalog>(
  function MicrochipIdCardCatalog(
    {
      className,
      petName = "Bruno",
      chipNumber = "981 0200 3321 7765",
      registry = "PetRegistry India",
      registeredOn = "Mar 2024",
      onVerify,
      ...props
    },
    ref
  ) {
    const [verified, setVerified] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-serif text-lg text-foreground">Microchip ID</h4>
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
            {petName}
          </span>
        </div>
        <p className="mt-2 text-center text-lg font-semibold tracking-[0.08em] text-foreground tabular-nums">
          {chipNumber}
        </p>
        <p className="mt-1 text-center text-xs text-muted-foreground">
          {registry} · registered {registeredOn}
        </p>
        <div className="mt-3 border-t border-dashed border-border pt-3">
          {verified ? (
            <p role="status" className="inline-flex items-center gap-1.5 text-sm text-success">
              <CheckIcon className="h-4 w-4" aria-hidden="true" />
              Registry lookup confirms this chip is active
            </p>
          ) : (
            <button
              type="button"
              onClick={() => {
                setVerified(true);
                onVerify?.();
              }}
              className="w-full rounded-md border border-border bg-transparent px-3 py-2 text-xs font-medium text-foreground"
            >
              Verify with the registry
            </button>
          )}
        </div>
      </div>
    );
  }
);

export default MicrochipIdCardCatalog;
