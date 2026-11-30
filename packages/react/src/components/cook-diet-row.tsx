"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CookDietStatus = "available" | "on-request" | "unavailable";

export interface CookDiet {
  id: string;
  /** Diet name, for example Vegetarian. */
  name: string;
  /** Whether the school offers it. */
  status: CookDietStatus;
  /** Menu change text, for example 1 dish changes. */
  change?: string;
}

export interface CookDietRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Diets the school lists. */
  diets: CookDiet[];
  /** Controlled picked id. */
  selected?: string;
  /** Initial picked id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the diet id. */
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

const DW: Record<CookDietStatus, string> = { available: "Available", "on-request": "On request", unavailable: "Not offered" };

/** A dietary option row. A radio group of diets with the status in words (Available, On request, Not offered) and the menu change text. Not offered diets are disabled with a dashed frame. The pick is written out, and an on request diet says The school confirms after booking. Statuses are props, nothing is promised. */
const CookDietRow = React.forwardRef<HTMLDivElement, CookDietRowProps>(({ diets, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(diets.filter((d) => d.status !== "unavailable").map((d) => d.id), selected, defaultSelected, onSelectedChange);
  const ch = diets.find((d) => d.id === cur);
  let k = -1;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Dietary option" className="flex flex-col gap-2">
        {diets.map((d) => { const off = d.status === "unavailable"; const on = d.id === cur; if (!off) k += 1; const i = k; return (
          <button key={d.id} type="button" role="radio" aria-checked={on} aria-disabled={off} disabled={off} data-id={d.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(d.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", off ? "border-dashed border-border" : on ? "border-primary" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{d.name}</span><span className="block break-words text-xs text-muted-foreground">{DW[d.status]}{d.change ? `, ${d.change}` : ""}</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `${ch.name}${ch.status === "on-request" ? ", The school confirms after booking" : ""}` : "No dietary option picked"}</p>
    </div>
  );
});
CookDietRow.displayName = "CookDietRow";

export { CookDietRow };
