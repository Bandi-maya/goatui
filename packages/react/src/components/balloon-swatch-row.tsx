"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BalloonColour {
  id: string;
  /** Colour name, always shown as text. */
  label: string;
  /** A token background class for the swatch, for example bg-primary. */
  swatchClassName: string;
}

export interface BalloonSwatchRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  colours: readonly BalloonColour[];
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (ids: string[]) => void;
  /** Most colours that can be picked. */
  max?: number;
}

/** A balloon colour swatch row. Each colour is a toggle button with a swatch, its name and a tick when picked. Colours past the limit switch off, and a line counts the picks. The swatch class comes from your tokens. */
const BalloonSwatchRow = React.forwardRef<HTMLDivElement, BalloonSwatchRowProps>(({ colours, value, defaultValue = [], onValueChange, max = 3, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>([...defaultValue]);
  const v = value ?? inner;
  const toggle = (id: string) => { const n = v.includes(id) ? v.filter((x) => x !== id) : [...v, id]; if (value === undefined) setInner(n); onValueChange?.(n); };
  const full = v.length >= max;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border border-border bg-card p-3", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">Balloon colours</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {colours.map((c) => { const on = v.includes(c.id); const off = full && !on; return (
          <button key={c.id} type="button" aria-pressed={on} disabled={off} onClick={() => toggle(c.id)} className={cn("flex min-h-10 items-center gap-2 rounded-md border-2 px-2 text-xs font-semibold text-foreground transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground", on ? "border-foreground bg-muted" : "border-border hover:bg-muted")}>
            <span aria-hidden className={cn("h-5 w-5 rounded-full border-2 border-foreground", c.swatchClassName)}></span>
            {on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{c.label}
          </button>
        ); })}
      </div>
      <p role="status" className="mt-2 text-xs text-muted-foreground">{v.length} of {max} colours picked{full ? ", that is the limit" : ""}</p>
    </div>
  );
});
BalloonSwatchRow.displayName = "BalloonSwatchRow";

export { BalloonSwatchRow };
