"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PrintTurnLine {
  id: string;
  /** Item type, for example Prints or Canvas. */
  item: string;
  /** Ready text for the standard service. */
  standard: string;
  /** Ready text for the rush service, if the shop offers one for this item. */
  rush?: string;
  /** Whether the item is in this order. */
  inOrder?: boolean;
}

export interface PrintTurnRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Ready times by item type. */
  lines: PrintTurnLine[];
  /** Text for the whole order, for standard and rush. */
  overall: { standard: string; rush?: string };
  /** Controlled rush state. */
  rush?: boolean;
  /** Initial rush state when uncontrolled. */
  defaultRush?: boolean;
  /** Called when rush is switched. */
  onRushChange?: (rush: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** A turnaround row. Ready times by item type, the ones in this order in plain frames and the others muted with Not in your order, and a Rush switch that swaps in the rush text where the shop has one. The whole order line is the shop's text. Times are props, nothing is worked out. */
const PrintTurnRow = React.forwardRef<HTMLDivElement, PrintTurnRowProps>(({ lines, overall, rush, defaultRush = false, onRushChange, className, ...props }, ref) => {
  const [r, flip] = useSwitch(rush, defaultRush, onRushChange);
  const hasRush = lines.some((l) => l.rush) || !!overall.rush;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", r ? "border-primary" : "border-border", className)} {...props}>
      <ul className="flex flex-col gap-1">{lines.map((l) => <li key={l.id} className={cn("flex items-baseline justify-between gap-2 rounded-md border-2 px-2 py-1 text-xs", l.inOrder ? "border-border" : "border-transparent text-muted-foreground")}><span className="font-semibold text-foreground">{l.item}</span><span>{l.inOrder ? (r && l.rush ? l.rush : l.standard) : "Not in your order"}</span></li>)}</ul>
      {hasRush && <button type="button" role="switch" aria-checked={r} onClick={flip} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 mt-2", r ? "border-primary" : "border-border")}><span className="text-sm font-semibold text-foreground">Rush service</span><span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{r && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{r ? "Rush on" : "Rush off"}</span></button>}
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">Whole order: {r && overall.rush ? overall.rush : overall.standard}</p>
    </div>
  );
});
PrintTurnRow.displayName = "PrintTurnRow";

export { PrintTurnRow };
