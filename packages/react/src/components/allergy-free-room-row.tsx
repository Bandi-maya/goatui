"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

const PREP_ITEMS = ["Feather-free bedding", "Fragrance-free clean", "No carpet refresh spray"];

/** Hypoallergenic room prep: what gets done before you arrive. */
export interface AllergyFreeRoomRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onRequest"> {
  items?: string[];
  onRequest?: () => void;
}

export const AllergyFreeRoomRow = React.forwardRef<HTMLDivElement, AllergyFreeRoomRowProps>(
  function AllergyFreeRoomRow(
    { className, items = PREP_ITEMS as unknown as string[], onRequest, ...props },
    ref
  ) {
    const [requested, setRequested] = React.useState(false);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Allergy-free prep</p>
        <ul className="mt-1.5 space-y-1">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <CheckIcon className="h-3 w-3 text-success" /> {item}
            </li>
          ))}
        </ul>
        {!requested ? (
          <button
            type="button"
            onClick={() => {
              setRequested(true);
              onRequest?.();
            }}
            className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          >
            Request prep
          </button>
        ) : (
          <p role="status" className="mt-3 text-xs font-medium text-foreground">
            <CheckIcon className="mr-1 inline h-3 w-3 text-success" />
            Prep scheduled before your arrival.
          </p>
        )}
      </div>
    );
  }
);

export default AllergyFreeRoomRow;
