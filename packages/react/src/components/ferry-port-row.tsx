"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FerryOnward {
  id: string;
  /** Mode, for example Bus 12. */
  mode: string;
  /** Detail text, for example Stop B, every 20 min. */
  note: string;
}

export interface FerryPortRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Arrival port. */
  port: string;
  /** Arrival time text. */
  arrives: string;
  /** Terminal or berth text. */
  terminal?: string;
  /** Onward options from the operator. */
  onward?: FerryOnward[];
  /** Controlled open state of the onward list. */
  open?: boolean;
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean;
  /** Called when the list opens or closes. */
  onOpenChange?: (open: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** A port arrival row. The port, arrival time and terminal, then a disclosure button for the onward options with the count in words (Onward options, 3) and aria-expanded. Options are text from the operator, nothing is routed. */
const FerryPortRow = React.forwardRef<HTMLDivElement, FerryPortRowProps>(({ port, arrives, terminal, onward = [], open, defaultOpen = false, onOpenChange, className, ...props }, ref) => {
  const [on, flip] = useSwitch(open, defaultOpen, onOpenChange);
  const id = React.useId();
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{port}</p><p className="text-xs font-semibold text-foreground">Arrives {arrives}</p></div>
      {terminal && <p className="break-words text-xs text-muted-foreground">{terminal}</p>}
      {onward.length > 0 && <><button type="button" aria-expanded={on} aria-controls={id} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 mt-2 inline-flex items-center gap-1">Onward options, {onward.length}<svg aria-hidden viewBox="0 0 20 20" className={cn("h-3 w-3 transition-transform duration-200 ease-out", on && "rotate-90")} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4l6 6-6 6" /></svg></button>
      <ul id={id} hidden={!on} className="mt-2 flex flex-col gap-1">{onward.map((o) => <li key={o.id} className="text-xs"><span className="font-semibold text-foreground">{o.mode}</span><span className="text-muted-foreground">, {o.note}</span></li>)}</ul></>}
    </div>
  );
});
FerryPortRow.displayName = "FerryPortRow";

export { FerryPortRow };
