"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type BaitKind = "live" | "lure" | "fly" | "cut";

export interface BaitChoiceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bait or lure name. */
  bait: string;
  /** Kind of bait. */
  kind: BaitKind;
  /** Size text, for example 7 cm. */
  size?: string;
  /** Casts made with it. */
  casts: number;
  /** Bites from those casts. */
  bites: number;
  /** Controlled selected state. */
  selected?: boolean;
  /** Initial selected state when uncontrolled. */
  defaultSelected?: boolean;
  /** Called when the selection changes. */
  onSelectedChange?: (selected: boolean) => void;
}

const KIND: Record<BaitKind, string> = { live: "Live bait", lure: "Lure", fly: "Fly", cut: "Cut bait" };

/** A bait and lure choice row. Name, kind and size, bites from casts in words, and a Use this bait toggle that shows Selected with a mark. Controlled or uncontrolled. */
const BaitChoiceRow = React.forwardRef<HTMLDivElement, BaitChoiceRowProps>(({ bait, kind, size, casts, bites, selected, defaultSelected = false, onSelectedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const on = selected ?? inner;
  const flip = () => { const n = !on; if (selected === undefined) setInner(n); onSelectedChange?.(n); };
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", on ? "border-primary" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{bait}</p><p className="text-xs text-muted-foreground">{KIND[kind]}{size ? `, ${size}` : ""}</p><p className="text-xs text-foreground">{bites} {bites === 1 ? "bite" : "bites"} from {casts} {casts === 1 ? "cast" : "casts"}</p></div>
      <button type="button" aria-pressed={on} onClick={flip} className="inline-flex items-center gap-1 min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? "Selected" : "Use this bait"}</button>
    </div>
  );
});
BaitChoiceRow.displayName = "BaitChoiceRow";

export { BaitChoiceRow };
