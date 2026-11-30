"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VehicleKind {
  id: string;
  name: string;
  /** Size limit text, for example up to 5.5 m long. */
  limit?: string;
  /** Fare for the vehicle. Zero reads as No charge. */
  fare: number;
}

export interface VehicleOnBoardRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Vehicle kinds. A No vehicle option is added at the end. */
  vehicles: VehicleKind[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled selected id, or "none". */
  selected?: string;
  /** Initial selected id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the id, or "none". */
  onSelectedChange?: (id: string) => void;
}

const useRadio = (ids: string[], selected: string | undefined, defaultSelected: string | undefined, on?: (id: string) => void) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const cur = selected ?? inner;
  const pick = (id: string) => { if (selected === undefined) setInner(id); on?.(id); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const id = ids[(i + step + ids.length) % ids.length];
    pick(id);
    (e.currentTarget.parentElement?.querySelector(`[data-id="${id}"]`) as HTMLElement | null)?.focus();
  };
  return { cur, pick, onKey };
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** A vehicle on board row. A radio group of vehicle kinds with the size limit text and the fare, plus No vehicle. Selected in words with a mark, arrow keys move the choice. Limits and fares are props. */
const VehicleOnBoardRow = React.forwardRef<HTMLDivElement, VehicleOnBoardRowProps>(({ vehicles, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const all = [...vehicles.map((v) => ({ id: v.id, name: v.name, line: `${v.fare === 0 ? "No charge" : money(v.fare, currency)}${v.limit ? `, ${v.limit}` : ""}` })), { id: "none", name: "No vehicle", line: "" }];
  const { cur, pick, onKey } = useRadio(all.map((v) => v.id), selected, defaultSelected, onSelectedChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Vehicle on board" className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      {all.map((v, i) => {
        const on = v.id === cur;
        return (
          <button key={v.id} type="button" role="radio" aria-checked={on} data-id={v.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(v.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{v.name}</span>{v.line && <span className="block text-xs text-muted-foreground">{v.line}</span>}</span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>
        );
      })}
    </div>
  );
});
VehicleOnBoardRow.displayName = "VehicleOnBoardRow";

export { VehicleOnBoardRow };
