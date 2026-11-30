"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface MealOption {
  id: string;
  name: string;
  price: number;
  /** Dietary note from the operator, for example Vegetarian. */
  note?: string;
}

export interface MealPreorderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Meals on offer. */
  meals: MealOption[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Most of each meal. Defaults to 4. */
  max?: number;
  /** Controlled quantities by meal id. */
  quantities?: Record<string, number>;
  /** Initial quantities when uncontrolled. */
  defaultQuantities?: Record<string, number>;
  /** Called with all quantities. */
  onQuantitiesChange?: (q: Record<string, number>) => void;
}

const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;
const SB = "flex h-10 w-10 items-center justify-center rounded-md border-2 border-primary text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60";

function Stepper({ label, value, max, onChange }: { label: string; value: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center gap-2">
      <button type="button" aria-label={`Remove one ${label}`} disabled={value <= 0} onClick={() => onChange(value - 1)} className={SB}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12" /></svg></button>
      <span aria-hidden className="min-w-[1.5rem] text-center text-sm font-semibold text-foreground">{value}</span>
      <button type="button" aria-label={`Add one ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)} className={SB}><svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M4 10h12M10 4v12" /></svg></button>
    </div>
  );
}

const useCount = (value: number | undefined, def: number, on?: (n: number) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, (n: number) => { if (value === undefined) setInner(n); on?.(n); }] as const;
};

/** An onboard meal pre order row. Each meal with price, dietary note and a quantity stepper, and the order in words (No meals ordered, 3 meals, $27.50). Controlled or uncontrolled. Nothing is ordered or charged. */
const MealPreorderRow = React.forwardRef<HTMLDivElement, MealPreorderRowProps>(({ meals, currency = "$", max = 4, quantities, defaultQuantities = {}, onQuantitiesChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<Record<string, number>>(defaultQuantities);
  const q = quantities ?? inner;
  const set = (id: string, n: number) => { const next = { ...q, [id]: n }; if (quantities === undefined) setInner(next); onQuantitiesChange?.(next); };
  const count = meals.reduce((s, m) => s + (q[m.id] ?? 0), 0);
  const total = meals.reduce((s, m) => s + (q[m.id] ?? 0) * m.price, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", count > 0 ? "border-primary" : "border-border", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {meals.map((m) => (
          <li key={m.id} className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-semibold text-foreground">{m.name}</p><p className="text-xs text-muted-foreground">{money(m.price, currency)}{m.note ? `, ${m.note}` : ""}</p></div><Stepper label={m.name} value={q[m.id] ?? 0} max={max} onChange={(n) => set(m.id, n)} /></li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{count === 0 ? "No meals ordered" : `${count} ${count === 1 ? "meal" : "meals"}, ${money(total, currency)}`}</p>
    </div>
  );
});
MealPreorderRow.displayName = "MealPreorderRow";

export { MealPreorderRow };
