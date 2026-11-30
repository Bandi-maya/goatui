"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type ShipmentAction = "ship" | "skip" | "pause";
export interface SkipPauseShipmentRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  /** Shipment date text. */
  date: string;
  value: ShipmentAction;
  onValueChange: (value: ShipmentAction) => void;
  /** Options to offer. Default all three. */
  options?: ShipmentAction[];
  /** Note for the chosen action, for example "Next shipment moves to Jan 7". */
  note?: string;
}

const ACTION_LABEL: Record<ShipmentAction, string> = { ship: "Ship", skip: "Skip this one", pause: "Pause plan" };

/** Segmented choice for one shipment: ship it, skip it or pause the plan. */
export const SkipPauseShipmentRow = React.forwardRef<HTMLDivElement, SkipPauseShipmentRowProps>(({ date, value, onValueChange, options = ["ship", "skip", "pause"], note, className, label, ...props }, ref) => {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const j = (i + d + options.length) % options.length;
    onValueChange(options[j]); refs.current[j]?.focus();
  };
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-md gap-2 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <span className="text-sm font-semibold text-foreground">{date}</span>
      <div role="radiogroup" aria-label={label ?? `Shipment on ${date}`} className="grid auto-cols-fr grid-flow-col gap-1 rounded-lg bg-muted p-1">
        {options.map((o, i) => {
          const on = o === value;
          return <button key={o} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} onClick={() => onValueChange(o)} onKeyDown={(e) => onKey(e, i)} className={cn("box-border h-8 appearance-none rounded-md border-0 px-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none", on ? "bg-background text-foreground shadow-sm" : "bg-transparent text-muted-foreground hover:text-foreground")}>{ACTION_LABEL[o]}</button>;
        })}
      </div>
      {note && <p role="status" className="m-0 text-xs text-muted-foreground">{note}</p>}
    </div>
  );
});
SkipPauseShipmentRow.displayName = "SkipPauseShipmentRow";
