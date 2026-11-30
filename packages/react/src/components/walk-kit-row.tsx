"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WalkKitItem {
  id: string;
  /** Item name, for example Waterproof jacket. */
  label: string;
  /** Whether the tour operator lists it as required. */
  required?: boolean;
  /** Whether it is ticked as packed at the start. */
  packed?: boolean;
}

export interface WalkKitRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** The operator's kit list. */
  items: WalkKitItem[];
  /** Called with the item id and whether it is now packed. */
  onPackedChange?: (id: string, packed: boolean) => void;
}

/** A kit list row. A checklist where each item is ticked as packed, Required marked in words on the operator's required items, and a count of packed items and of required items still to pack. The list is a prop, nothing is advised. */
const WalkKitRow = React.forwardRef<HTMLDivElement, WalkKitRowProps>(({ items, onPackedChange, className, ...props }, ref) => {
  const [on, setOn] = React.useState<Record<string, boolean>>(() => Object.fromEntries(items.map((i) => [i.id, !!i.packed])));
  const packed = items.filter((i) => on[i.id]).length;
  const reqLeft = items.filter((i) => i.required && !on[i.id]).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", reqLeft === 0 && items.length > 0 ? "border-success" : "border-border", className)} {...props}>
      <p role="status" className="mb-1 text-sm font-semibold text-foreground">{packed} of {items.length} packed{reqLeft > 0 ? `, ${reqLeft} required to go` : ""}</p>
      <ul className="flex flex-col gap-1">
        {items.map((i) => { const p = !!on[i.id]; return <li key={i.id}><button type="button" role="checkbox" aria-checked={p} onClick={() => { setOn((o) => ({ ...o, [i.id]: !p })); onPackedChange?.(i.id, !p); }} className="flex min-h-10 w-full items-center gap-2 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2", p ? "border-primary text-foreground" : "border-border")}>{p && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
          <span className="min-w-0 text-xs"><span className="block break-words font-semibold text-foreground">{i.label}</span><span className="text-muted-foreground">{p ? "Packed" : "Not packed"}{i.required ? ", Required" : ""}</span></span>
        </button></li>; })}
      </ul>
    </div>
  );
});
WalkKitRow.displayName = "WalkKitRow";

export { WalkKitRow };
