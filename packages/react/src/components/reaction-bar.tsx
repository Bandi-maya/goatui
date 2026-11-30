"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReactionOption { id: string; symbol: string; label: string }
export interface ReactionBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly ReactionOption[];
  /** Reactions you already added. */
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (ids: readonly string[]) => void;
}

/** A short bar of quick reactions that floats above a message. Each is a toggle with a name, a chosen one shows a heavier outline and a dot, and arrow keys move between them. */
const ReactionBar = React.forwardRef<HTMLDivElement, ReactionBarProps>(({ options, value, defaultValue = [], onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<readonly string[]>(defaultValue), cur = value ?? inner;
  const toggle = (id: string) => { const n = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]; setInner(n); onValueChange?.(n); };
  const key = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return;
    const b = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>("button")), k = b.indexOf(document.activeElement as HTMLButtonElement); if (k < 0) return;
    e.preventDefault(); b[(k + d + b.length) % b.length].focus();
  };
  return (
    <div ref={ref} role="toolbar" aria-label="Add a reaction" onKeyDown={key} className={cn("inline-flex gap-1 rounded-md border border-border bg-card p-1", className)} {...props}>
      {options.map((o) => {
        const on = cur.includes(o.id);
        return (
          <button key={o.id} type="button" aria-label={o.label} aria-pressed={on} onClick={() => toggle(o.id)} className={cn("relative flex h-10 w-10 items-center justify-center rounded-md border-2 text-xl transition-transform duration-150 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-110 active:scale-[0.92] motion-reduce:transition-none", on ? "border-foreground bg-muted" : "border-transparent", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background")}>
            <span aria-hidden>{o.symbol}</span>
            {on && <span aria-hidden className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-foreground" />}
          </button>
        );
      })}
    </div>
  );
});
ReactionBar.displayName = "ReactionBar";

export { ReactionBar };
