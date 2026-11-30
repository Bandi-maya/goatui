"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PetPlace {
  id: string;
  name: string;
  /** Fee per pet. Zero reads as No fee. */
  fee: number;
  /** Places left. Supplied by the parent. */
  left: number;
}

export interface PetOnBoardRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Where pets can travel, from the operator. A No pet option is added at the end. */
  places: PetPlace[];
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

/** A pet on board row. A radio group of the places pets can travel, with the fee and the places left in words (Only 2 left, Full), plus No pet. Full places are disabled. Selected with a mark. The rules are the operator's, passed as props. */
const PetOnBoardRow = React.forwardRef<HTMLDivElement, PetOnBoardRowProps>(({ places, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const all = [...places, { id: "none", name: "No pet", fee: 0, left: -1 }];
  const { cur, pick, onKey } = useRadio(all.map((p) => p.id), selected, defaultSelected, onSelectedChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Pet on board" className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      {all.map((p, i) => {
        const on = p.id === cur;
        const none = p.id === "none";
        const full = !none && p.left <= 0;
        return (
          <button key={p.id} type="button" role="radio" aria-checked={on} disabled={full} data-id={p.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(p.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{p.name}</span>{!none && <span className="block text-xs text-muted-foreground">{p.fee === 0 ? "No fee" : money(p.fee, currency)}, {full ? "Full" : `${p.left} ${p.left === 1 ? "place" : "places"} left`}</span>}</span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>
        );
      })}
    </div>
  );
});
PetOnBoardRow.displayName = "PetOnBoardRow";

export { PetOnBoardRow };
