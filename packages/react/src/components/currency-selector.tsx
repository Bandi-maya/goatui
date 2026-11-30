"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck, IconChevronDown } from "../lib/sections";

export interface CurrencyOption {
  code: string;
  symbol: string;
  name?: string;
}

export interface CurrencySelectorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  "aria-label": string;
  currencies: CurrencyOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (code: string) => void;
}

/** Compact currency listbox: a symbol button opening a keyboard-navigable currency list. */
const CurrencySelector = React.forwardRef<HTMLDivElement, CurrencySelectorProps>(
  ({ className, "aria-label": ariaLabel, currencies, value, defaultValue, onValueChange, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? currencies[0]?.code);
    const code = value ?? inner;
    const idx = Math.max(0, currencies.findIndex((c) => c.code === code));
    const [open, setOpen] = React.useState(false);
    const [focus, setFocus] = React.useState(idx);
    const root = React.useRef<HTMLDivElement>(null);
    React.useEffect(() => {
      if (!open) return;
      const onDoc = (e: MouseEvent) => {
        if (!root.current?.contains(e.target as Node)) setOpen(false);
      };
      document.addEventListener("mousedown", onDoc);
      return () => document.removeEventListener("mousedown", onDoc);
    }, [open]);
    const pick = (i: number) => {
      const c = currencies[i];
      if (!c) return;
      if (value === undefined) setInner(c.code);
      onValueChange?.(c.code);
      setOpen(false);
    };
    const cur = currencies[idx];
    return (
      <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} className={cn("relative inline-block", className)} {...props}>
        <button
          type="button"
          aria-label={ariaLabel}
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => { setFocus(idx); setOpen(!open); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && !open) {
              e.preventDefault();
              setFocus(idx);
              setOpen(true);
            }
          }}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {cur && <span className="font-semibold tabular-nums">{cur.symbol} {cur.code}</span>}
          <IconChevronDown size={16} className={cn("text-muted-foreground transition-transform motion-reduce:transition-none", open && "rotate-180")} />
        </button>
        {open && (
          <ul
            role="listbox"
            aria-label={ariaLabel}
            tabIndex={-1}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setFocus((f) => Math.min(currencies.length - 1, f + 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setFocus((f) => Math.max(0, f - 1));
              }
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                pick(focus);
              }
              if (e.key === "Escape") setOpen(false);
            }}
            className="absolute right-0 z-20 mt-2 max-h-64 w-56 overflow-auto rounded-xl border border-border bg-card p-1 shadow-md"
          >
            {currencies.map((c, i) => (
              <li key={c.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={c.code === code}
                  onClick={() => pick(i)}
                  onMouseEnter={() => setFocus(i)}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    i === focus && "bg-muted",
                    c.code === code ? "font-medium text-foreground" : "text-muted-foreground"
                  )}
                >
                  <span className="w-6 shrink-0 text-center tabular-nums">{c.symbol}</span>
                  <span className="min-w-0 flex-1 truncate">{c.code}{c.name ? ` - ${c.name}` : ""}</span>
                  {c.code === code && <IconCheck size={16} className="shrink-0 text-primary" />}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
);
CurrencySelector.displayName = "CurrencySelector";

export { CurrencySelector };
