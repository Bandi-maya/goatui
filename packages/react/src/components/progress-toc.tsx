"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface ProgressTocItem { id: string; label: string }

export interface ProgressTocProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  items: ProgressTocItem[];
  /** Controlled current section index. */
  current?: number;
  defaultCurrent?: number;
  onCurrentChange?: (index: number, item: ProgressTocItem) => void;
}

/** A reading-progress contents list: a vertical rail fills to the current section, read sections get a filled dot, and the percent read shows at the top. */
const ProgressToc = React.forwardRef<HTMLElement, ProgressTocProps>(({ items, current, defaultCurrent = 0, onCurrentChange, className, ...props }, ref) => {
  const [cur, setCur] = useControllable(current, defaultCurrent, (i) => onCurrentChange?.(i, items[i]));
  const pct = items.length > 1 ? Math.round((cur / (items.length - 1)) * 100) : items.length ? 100 : 0;
  return (
    <nav ref={ref} aria-label="Reading progress" className={cn("w-56 max-w-full", className)} {...props}>
      <p className="mb-2 text-xs font-medium tabular-nums text-muted-foreground" aria-live="polite">{pct}% read</p>
      <ol className="relative m-0 list-none p-0">
        <span aria-hidden className="absolute left-[7px] top-[22px] w-0.5 rounded-full bg-border" style={{ bottom: 22 }} />
        <span aria-hidden className="absolute left-[7px] top-[22px] w-0.5 rounded-full bg-primary transition-[height] duration-300 ease-out" style={{ height: "calc((100% - 44px) * " + (items.length > 1 ? cur / (items.length - 1) : 0) + ")" }} />
        {items.map((it, i) => (
          <li key={it.id}>
            <button type="button" aria-current={i === cur ? "location" : undefined} onClick={() => setCur(i)} className={cn("relative flex h-11 w-full items-center gap-3 rounded-full text-left text-sm transition-[color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", i === cur ? "font-medium text-foreground" : i < cur ? "text-foreground/80" : "text-muted-foreground")}>
              <span aria-hidden className={cn("relative z-[1] h-4 w-4 shrink-0 rounded-full border-2 transition-colors duration-200", i <= cur ? "border-primary bg-primary" : "border-border bg-card")} />
              <span className="min-w-0 truncate">{it.label}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
});
ProgressToc.displayName = "ProgressToc";

export { ProgressToc };
