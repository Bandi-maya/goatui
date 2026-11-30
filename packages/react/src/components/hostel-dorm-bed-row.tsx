"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type BedKind = "lower" | "upper" | "pod";

export interface DormBed {
  id: string;
  /** Bed label, for example 4. */
  label: string;
  kind: BedKind;
  /** Whether the bed is taken. */
  taken?: boolean;
}

export interface HostelDormBedRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Dorm name, for example Mixed 8-bed dorm. */
  dorm: string;
  /** Beds in the dorm. */
  beds: DormBed[];
  /** Price per night. */
  price: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled selected bed id. */
  selected?: string;
  /** Initial selected bed id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the bed id when the choice changes. */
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
const BK: Record<BedKind, string> = { lower: "Lower bunk", upper: "Upper bunk", pod: "Pod" };

/** A dorm bed selection row. The dorm and price per night, then a grid of beds. Each free bed is a radio with its number, taken beds read Taken and are not focusable, and the choice is written out (Bed 4, Lower bunk). Arrow keys move through free beds. Beds are props. */
const HostelDormBedRow = React.forwardRef<HTMLDivElement, HostelDormBedRowProps>(({ dorm, beds, price, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const free = beds.filter((b) => !b.taken);
  const { cur, pick, onKey } = useRadio(free.map((b) => b.id), selected, defaultSelected, onSelectedChange);
  const chosen = beds.find((b) => b.id === cur && !b.taken);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{dorm}</p><p className="text-xs font-semibold text-foreground">{money(price, currency)} a night</p></div>
      <div role="radiogroup" aria-label="Choose a bed" className="mt-2 grid grid-cols-4 gap-2">
        {beds.map((b) => {
          if (b.taken) return <div key={b.id} className="flex min-h-12 flex-col items-center justify-center rounded-md border-2 border-dashed border-border px-1 text-xs text-muted-foreground"><span className="font-semibold">{b.label}</span><span>Taken</span></div>;
          const on = b.id === cur;
          const i = free.indexOf(b);
          return <button key={b.id} type="button" role="radio" aria-checked={on} aria-label={`Bed ${b.label}, ${BK[b.kind]}`} data-id={b.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(b.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-12 flex-col items-center justify-center rounded-md border-2 px-1 text-xs transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}><span className="font-semibold text-foreground">{b.label}</span><span className="text-muted-foreground">{BK[b.kind]}</span></button>;
        })}
      </div>
      <p role="status" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{chosen && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{chosen ? `Bed ${chosen.label}, ${BK[chosen.kind]}` : "No bed chosen"}</p>
    </div>
  );
});
HostelDormBedRow.displayName = "HostelDormBedRow";

export { HostelDormBedRow };
