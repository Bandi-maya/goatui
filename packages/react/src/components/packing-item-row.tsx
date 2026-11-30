"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PackingItemRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Item name. */
  label: string;
  /** Quantity to pack. */
  quantity?: number;
  /** Group text, for example Sleeping. */
  group?: string;
  /** Controlled packed state. */
  packed?: boolean;
  /** Initial packed state when uncontrolled. */
  defaultPacked?: boolean;
  /** Called when the packed state changes. */
  onPackedChange?: (packed: boolean) => void;
}

/** A packing list item row. A checkbox button, the item with its quantity and group, and a state in words (Packed, Still to pack) with a tick. Controlled or uncontrolled. */
const PackingItemRow = React.forwardRef<HTMLDivElement, PackingItemRowProps>(({ label, quantity = 1, group, packed, defaultPacked = false, onPackedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultPacked);
  const on = packed ?? inner;
  const flip = () => { const n = !on; if (packed === undefined) setInner(n); onPackedChange?.(n); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border-2 bg-card p-2.5", on ? "border-success" : "border-border", className)} {...props}>
      <button type="button" role="checkbox" aria-checked={on} aria-label={`${label}, ${on ? "packed" : "still to pack"}`} onClick={flip} className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-success bg-success text-background" : "border-foreground bg-card")}>
        {on && <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}
      </button>
      <div className="min-w-0 flex-1"><p className={cn("break-words text-sm font-semibold text-foreground", on && "line-through decoration-2")}>{label}{quantity > 1 ? ` x${quantity}` : ""}</p>{group && <p className="text-xs text-muted-foreground">{group}</p>}</div>
      <p role="status" className="shrink-0 whitespace-nowrap text-xs font-semibold text-foreground">{on ? "Packed" : "Still to pack"}</p>
    </div>
  );
});
PackingItemRow.displayName = "PackingItemRow";

export { PackingItemRow };
