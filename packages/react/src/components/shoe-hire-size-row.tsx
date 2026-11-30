"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ShoeHireSizeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sizes on hire, for example 4, 5, 6. */
  sizes: string[];
  /** Hire price per pair. Zero reads as Included. */
  price: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled size, or "own" for own shoes. */
  selected?: string;
  /** Initial size when uncontrolled. */
  defaultSelected?: string;
  /** Called with the size, or "own". */
  onSelectedChange?: (size: string) => void;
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

/** A shoe size hire row. A radio group of sizes plus Own shoes, with the hire price per pair in words and the result (Size 7 hire, $4.00, Own shoes, no hire). Arrow keys move the choice. */
const ShoeHireSizeRow = React.forwardRef<HTMLDivElement, ShoeHireSizeRowProps>(({ sizes, price, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const all = [...sizes, "own"];
  const { cur, pick, onKey } = useRadio(all, selected, defaultSelected, onSelectedChange);
  const cost = price === 0 ? "Included" : money(price, currency);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", cur && cur !== "own" ? "border-primary" : "border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">Shoe hire, {cost} per pair</p>
      <div role="radiogroup" aria-label="Shoe size" className="mt-1.5 flex flex-wrap gap-1.5">
        {all.map((s, i) => {
          const on = s === cur;
          return <button key={s} type="button" role="radio" aria-checked={on} data-id={s} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(s)} onKeyDown={(e) => onKey(e, i)} className={cn("inline-flex min-h-10 min-w-[2.5rem] items-center justify-center gap-1 rounded-md border-2 px-3 text-xs transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary font-semibold text-foreground" : "border-border text-muted-foreground")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{s === "own" ? "Own shoes" : s}</button>;
        })}
      </div>
      <p role="status" className="mt-1.5 text-xs font-semibold text-foreground">{cur === undefined ? "Choose a size" : cur === "own" ? "Own shoes, no hire" : `Size ${cur} hire, ${cost}`}</p>
    </div>
  );
});
ShoeHireSizeRow.displayName = "ShoeHireSizeRow";

export { ShoeHireSizeRow };
