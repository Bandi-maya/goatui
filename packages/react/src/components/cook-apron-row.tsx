"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CookApronRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sizes on offer, for example S, M, L. */
  sizes: string[];
  /** Price to keep the apron. Zero reads Free to keep. */
  keepPrice: number;
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled size. */
  size?: string;
  /** Initial size when uncontrolled. */
  defaultSize?: string;
  /** Controlled keep state. */
  keep?: boolean;
  /** Initial keep state when uncontrolled. */
  defaultKeep?: boolean;
  /** Called with the size. */
  onSizeChange?: (size: string) => void;
  /** Called with the keep state. */
  onKeepChange?: (keep: boolean) => void;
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
const useSwitch = (value: boolean | undefined, def: boolean, on?: (v: boolean) => void) => {
  const [inner, setInner] = React.useState(def);
  const cur = value ?? inner;
  return [cur, () => { const n = !cur; if (value === undefined) setInner(n); on?.(n); }] as const;
};
const money = (n: number, c: string) => `${c}${n.toFixed(2)}`;

/** An apron and kit row. Size buttons for the apron the school lends, and a switch to keep it with the price. Written out as Apron M, borrowed or Apron M, yours to keep, $12.00. With no size it says Pick an apron size. Sizes and prices are props. */
const CookApronRow = React.forwardRef<HTMLDivElement, CookApronRowProps>(({ sizes, keepPrice, currency = "$", size, defaultSize, keep, defaultKeep = false, onSizeChange, onKeepChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(sizes, size, defaultSize, onSizeChange);
  const [k, flip] = useSwitch(keep, defaultKeep, onKeepChange);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div role="radiogroup" aria-label="Apron size" className="flex flex-wrap gap-1">
        {sizes.map((z, i) => { const on = z === cur; return (
          <button key={z} type="button" role="radio" aria-checked={on} data-id={z} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(z)} onKeyDown={(e) => onKey(e, i)} className={cn("min-h-10 min-w-10 rounded-md border-2 bg-card px-2 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>{z}</button>); })}
      </div>
      <button type="button" role="switch" aria-checked={k} onClick={flip} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 mt-2", k ? "border-primary" : "border-border")}><span className="text-sm font-semibold text-foreground">Keep the apron, {keepPrice === 0 ? "free to keep" : money(keepPrice, currency)}</span></button>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{cur ? `Apron ${cur}, ${k ? `yours to keep${keepPrice > 0 ? `, ${money(keepPrice, currency)}` : ""}` : "borrowed"}` : "Pick an apron size"}</p>
    </div>
  );
});
CookApronRow.displayName = "CookApronRow";

export { CookApronRow };
