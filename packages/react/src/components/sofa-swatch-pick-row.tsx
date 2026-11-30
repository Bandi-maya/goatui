"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SwatchOption {
  id: string;
  name: string;
  material: string;
  /** Whether the fabric can be ordered. Defaults to true. */
  inStock?: boolean;
}

export interface SofaSwatchPickRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Fabrics to choose from. */
  swatches: SwatchOption[];
  /** Controlled selected fabric id. */
  selected?: string;
  /** Initial selected fabric id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the fabric id when the choice changes. */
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

/** A sofa fabric swatch choice row. A radio group of fabrics with a swatch tile showing the initials, name and material, Selected in words with a mark, and Out of stock in words for fabrics that cannot be ordered. Arrow keys move the choice. */
const SofaSwatchPickRow = React.forwardRef<HTMLDivElement, SofaSwatchPickRowProps>(({ swatches, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(swatches.map((s) => s.id), selected, defaultSelected, onSelectedChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Sofa fabric" className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      {swatches.map((s, i) => {
        const on = s.id === cur;
        const out = s.inStock === false;
        return (
          <button key={s.id} type="button" role="radio" aria-checked={on} disabled={out} data-id={s.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(s.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span className="flex items-center gap-3">
              <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-border bg-muted text-xs font-semibold text-foreground">{s.name.slice(0, 2).toUpperCase()}</span>
              <span><span className="block text-sm font-semibold text-foreground">{s.name}</span><span className="block text-xs text-muted-foreground">{s.material}</span></span>
            </span>
            {out ? <span className="text-xs font-semibold text-foreground">Out of stock</span> : on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>
        );
      })}
    </div>
  );
});
SofaSwatchPickRow.displayName = "SofaSwatchPickRow";

export { SofaSwatchPickRow };
