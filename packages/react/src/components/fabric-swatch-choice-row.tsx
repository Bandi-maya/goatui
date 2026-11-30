"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type SwatchPattern = "plain" | "stripe" | "check" | "herringbone";
export interface FabricSwatch {
  id: string;
  name: string;
  pattern: SwatchPattern;
  composition?: string;
}

export interface FabricSwatchChoiceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Swatches to choose from. */
  swatches: FabricSwatch[];
  /** Controlled selected swatch id. */
  selected?: string;
  /** Initial selected swatch id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the swatch id when the choice changes. */
  onSelectedChange?: (id: string) => void;
}

function Pattern({ kind }: { kind: SwatchPattern }) {
  const body = kind === "stripe" ? <path d="M4 0v28M12 0v28M20 0v28M28 0v28M36 0v28" /> : kind === "check" ? <path d="M0 9h40M0 19h40M10 0v28M24 0v28" /> : kind === "herringbone" ? <path d="M0 8l8 6 8-6 8 6 8-6 8 6M0 20l8 6 8-6 8 6 8-6 8 6" /> : null;
  return <svg aria-hidden viewBox="0 0 40 28" className="h-7 w-10 rounded-md border-2 border-border text-foreground" fill="none" stroke="currentColor" strokeWidth="2">{body}</svg>;
}

/** A fabric swatch choice row. A radio group of swatches, each with a pattern mark (plain, stripe, check, herringbone), its name and composition, and Selected in words with a mark. Controlled or uncontrolled, arrow keys move the choice. */
const FabricSwatchChoiceRow = React.forwardRef<HTMLDivElement, FabricSwatchChoiceRowProps>(({ swatches, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultSelected);
  const cur = selected ?? inner;
  const pick = (id: string) => { if (selected === undefined) setInner(id); onSelectedChange?.(id); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const n = swatches[(i + step + swatches.length) % swatches.length];
    pick(n.id);
    (e.currentTarget.parentElement?.querySelector(`[data-id="${n.id}"]`) as HTMLElement | null)?.focus();
  };
  return (
    <div ref={ref} role="radiogroup" aria-label="Fabric swatch" className={cn("flex w-full max-w-md flex-wrap gap-2", className)} {...props}>
      {swatches.map((s, i) => {
        const on = s.id === cur;
        return (
          <button key={s.id} type="button" role="radio" aria-checked={on} data-id={s.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(s.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-w-[8rem] flex-1 flex-col items-start gap-1 rounded-md border-2 bg-card p-2 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>
            <Pattern kind={s.pattern} />
            <span className="text-sm font-semibold text-foreground">{s.name}</span>
            <span className="text-xs text-muted-foreground">{s.pattern}{s.composition ? `, ${s.composition}` : ""}</span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>
        );
      })}
    </div>
  );
});
FabricSwatchChoiceRow.displayName = "FabricSwatchChoiceRow";

export { FabricSwatchChoiceRow };
