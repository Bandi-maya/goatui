"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CarriagePreferenceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Controlled quiet carriage preference. */
  quiet?: boolean;
  /** Initial quiet carriage preference when uncontrolled. */
  defaultQuiet?: boolean;
  /** Controlled table seat preference. */
  table?: boolean;
  /** Initial table seat preference when uncontrolled. */
  defaultTable?: boolean;
  /** Whether a quiet carriage is offered on this train. Defaults to true. */
  quietOffered?: boolean;
  /** Whether table seats are offered on this train. Defaults to true. */
  tableOffered?: boolean;
  /** Called with the quiet carriage preference. */
  onQuietChange?: (quiet: boolean) => void;
  /** Called with the table seat preference. */
  onTableChange?: (table: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** A quiet carriage and table seat preference row. Two switches with the state in words (Quiet carriage preferred, No quiet carriage preference, Not on this train) and a mark. Not offered switches are disabled. Preferences only, nothing is reserved. */
const CarriagePreferenceRow = React.forwardRef<HTMLDivElement, CarriagePreferenceRowProps>(({ quiet, defaultQuiet = false, table, defaultTable = false, quietOffered = true, tableOffered = true, onQuietChange, onTableChange, className, ...props }, ref) => {
  const [q, flipQ] = useSwitch(quiet, defaultQuiet, onQuietChange);
  const [t, flipT] = useSwitch(table, defaultTable, onTableChange);
  const item = (label: string, on: boolean, offered: boolean, flip: () => void, yes: string, no: string) => (
    <button type="button" role="switch" aria-checked={offered && on} disabled={!offered} onClick={flip} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", offered && on ? "border-primary" : "border-border")}>
      <span className="text-sm font-semibold text-foreground">{label}</span>
      <span role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{offered && on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!offered ? "Not on this train" : on ? yes : no}</span>
    </button>
  );
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      {item("Quiet carriage", q, quietOffered, flipQ, "Quiet carriage preferred", "No quiet carriage preference")}
      {item("Table seat", t, tableOffered, flipT, "Table seat preferred", "No table seat preference")}
    </div>
  );
});
CarriagePreferenceRow.displayName = "CarriagePreferenceRow";

export { CarriagePreferenceRow };
