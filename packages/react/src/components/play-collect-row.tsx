"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PlayPerson {
  id: string;
  /** Name as written. */
  name: string;
  /** Relation as written, for example Grandparent. */
  relation: string;
  /** True when the parent has named this person for today. */
  named: boolean;
}

export interface PlayCollectRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** People known to the setting. */
  people: PlayPerson[];
  /** Controlled selected id. */
  selected?: string;
  /** Initial selected id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the id when the choice changes. */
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

/** A collection row. A radio group of the adults the setting knows, each with the relation and Named for today, Not named or Selected in words with a mark. Adults not named for today are disabled and dashed, arrow keys move among named ones. The list and who is named come from the parent, nothing is checked or allowed here. */
const PlayCollectRow = React.forwardRef<HTMLDivElement, PlayCollectRowProps>(({ people, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const open = people.filter((p) => p.named);
  const { cur, pick, onKey } = useRadio(open.map((p) => p.id), selected, defaultSelected, onSelectedChange);
  const ch = open.find((p) => p.id === cur);
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Collected by" className="flex flex-col gap-2">
        {people.map((p) => { const oi = open.findIndex((o) => o.id === p.id); const on = p.id === cur && p.named; return (
          <button key={p.id} type="button" role="radio" aria-checked={on} aria-disabled={!p.named} disabled={!p.named} data-id={p.id} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(p.id)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border", !p.named && "border-dashed")}>
            <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{p.name}</span><span className="block text-xs text-muted-foreground">{p.relation}</span></span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{!p.named ? "Not named" : on ? "Selected" : "Named for today"}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{ch ? `Collected by ${ch.name}, ${ch.relation.toLowerCase()}` : "Pick who collects"}</p>
    </div>
  );
});
PlayCollectRow.displayName = "PlayCollectRow";

export { PlayCollectRow };
