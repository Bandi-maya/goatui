"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TokenBundle {
  id: string;
  /** Tokens in the bundle. */
  tokens: number;
  price: number;
  /** Bonus tokens on top. */
  bonus?: number;
}

export interface TokenBundleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Bundles on offer. */
  bundles: TokenBundle[];
  /** Currency symbol. Defaults to $. */
  currency?: string;
  /** Controlled selected bundle id. */
  selected?: string;
  /** Initial selected bundle id when uncontrolled. */
  defaultSelected?: string;
  /** Called with the bundle id when the choice changes. */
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

/** An arcade token bundle row. A radio group of bundles with the tokens, the bonus in words (+10 bonus, No bonus), the price and the price per token. Selected in words with a mark, arrow keys move the choice. Nothing is bought. */
const TokenBundleRow = React.forwardRef<HTMLDivElement, TokenBundleRowProps>(({ bundles, currency = "$", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const { cur, pick, onKey } = useRadio(bundles.map((b) => b.id), selected, defaultSelected, onSelectedChange);
  return (
    <div ref={ref} role="radiogroup" aria-label="Token bundle" className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      {bundles.map((b, i) => {
        const on = b.id === cur;
        const all = b.tokens + (b.bonus ?? 0);
        return (
          <button key={b.id} type="button" role="radio" aria-checked={on} data-id={b.id} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(b.id)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span><span className="block text-sm font-semibold text-foreground">{b.tokens} tokens, {money(b.price, currency)}</span><span className="block text-xs text-muted-foreground">{b.bonus ? `+${b.bonus} bonus, ${all} in all` : "No bonus"}, {money(b.price / all, currency)} per token</span></span>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>
        );
      })}
    </div>
  );
});
TokenBundleRow.displayName = "TokenBundleRow";

export { TokenBundleRow };
