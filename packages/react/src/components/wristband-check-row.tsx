"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WristbandField {
  /** Field name, for example Name. */
  label: string;
  /** Value printed on the wristband. */
  value: string;
}

export interface WristbandCheckRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue"> {
  /** Fields printed on the wristband. */
  fields: WristbandField[];
  /** Controlled labels of confirmed fields. */
  confirmed?: string[];
  /** Initial confirmed labels when uncontrolled. */
  defaultConfirmed?: string[];
  /** Called with the confirmed labels. */
  onConfirmedChange?: (labels: string[]) => void;
}

/** A patient wristband check row. Each printed field with its value and a Confirm button that becomes the word Confirmed with a tick, and a count in words (2 of 3 checked, All checked). Controlled or uncontrolled. */
const WristbandCheckRow = React.forwardRef<HTMLDivElement, WristbandCheckRowProps>(({ fields, confirmed, defaultConfirmed = [], onConfirmedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(defaultConfirmed);
  const cur = confirmed ?? inner;
  const confirm = (l: string) => { if (cur.includes(l)) return; const n = [...cur, l]; if (confirmed === undefined) setInner(n); onConfirmedChange?.(n); };
  const done = fields.filter((f) => cur.includes(f.label)).length;
  const all = done === fields.length && fields.length > 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", all ? "border-border" : "border-foreground", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">Wristband check</p><p role="status" className="text-xs font-semibold text-foreground">{all ? "All checked" : `${done} of ${fields.length} checked`}</p></div>
      <ul className="mt-2 space-y-1.5">
        {fields.map((f) => {
          const on = cur.includes(f.label);
          return (
            <li key={f.label} className={cn("flex items-center gap-2 rounded-md border-2 px-2 py-1.5", on ? "border-border" : "border-dashed border-foreground")}>
              <div className="min-w-0 flex-1"><p className="text-[11px] uppercase tracking-wide text-muted-foreground">{f.label}</p><p className="break-words text-sm font-semibold text-foreground">{f.value}</p></div>
              {on ? <p className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>Confirmed</p> : <button type="button" aria-label={`Confirm ${f.label}`} onClick={() => confirm(f.label)} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Confirm</button>}
            </li>
          );
        })}
      </ul>
    </div>
  );
});
WristbandCheckRow.displayName = "WristbandCheckRow";

export { WristbandCheckRow };
