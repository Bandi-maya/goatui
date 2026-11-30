"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CookEquipRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Equipment the school provides. */
  provided: string[];
  /** Things the school asks you to bring. */
  bring: string[];
  /** Controlled state of the bring list being noted. */
  noted?: boolean;
  /** Initial noted state when uncontrolled. */
  defaultNoted?: boolean;
  /** Called when the noted state changes. */
  onNotedChange?: (noted: boolean) => void;
}

const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** An equipment provided row. Two lists side by side, Provided by the school and Bring with you, and a switch that notes the bring list. Written out as Bring list noted, 2 items or No bring list needed. Lists are props. */
const CookEquipRow = React.forwardRef<HTMLDivElement, CookEquipRowProps>(({ provided, bring, noted, defaultNoted = false, onNotedChange, className, ...props }, ref) => {
  const [on, flip] = useSwitch(noted, defaultNoted, onNotedChange);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div><p className="text-xs font-semibold text-foreground">Provided by the school</p><ul className="mt-1 flex flex-col gap-0.5 text-xs text-muted-foreground">{provided.map((p) => <li key={p} className="inline-flex items-center gap-1"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> <span className="break-words">{p}</span></li>)}</ul></div>
        <div><p className="text-xs font-semibold text-foreground">Bring with you</p>{bring.length === 0 ? <p className="mt-1 text-xs text-muted-foreground">Nothing to bring</p> : <ul className="mt-1 flex flex-col gap-0.5 text-xs text-muted-foreground">{bring.map((p) => <li key={p} className="break-words">+ {p}</li>)}</ul>}</div>
      </div>
      {bring.length > 0 && <button type="button" role="switch" aria-checked={on} onClick={flip} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 mt-2", on ? "border-primary" : "border-border")}><span className="text-sm font-semibold text-foreground">Note the bring list</span><span role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{on ? `Bring list noted, ${bring.length} ${bring.length === 1 ? "item" : "items"}` : "Bring list not noted"}</span></button>}
      {bring.length === 0 && <p role="status" className="mt-2 text-xs font-semibold text-foreground">No bring list needed</p>}
    </div>
  );
});
CookEquipRow.displayName = "CookEquipRow";

export { CookEquipRow };
