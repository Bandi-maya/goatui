"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface QuestionSortOption { id: string; label: string; count?: number }

export interface QuestionSortTabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: readonly QuestionSortOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

const DEFAULT_OPTIONS: readonly QuestionSortOption[] = [{ id: "newest", label: "Newest" }, { id: "top", label: "Top" }, { id: "unanswered", label: "Unanswered" }];
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** Sort tabs for a question list: Newest, Top and Unanswered by default. The active tab has a heavy underline and bold text. Arrow keys, Home and End move between tabs. */
const QuestionSortTabs = React.forwardRef<HTMLDivElement, QuestionSortTabsProps>(({ options = DEFAULT_OPTIONS, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue ?? options[0]?.id), cur = value ?? inner;
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const pick = (i: number) => { const o = options[i]; if (!o) return; setInner(o.id); onValueChange?.(o.id); refs.current[i]?.focus(); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = options.length;
    if (e.key === "ArrowRight") { e.preventDefault(); pick((i + 1) % n); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); pick((i - 1 + n) % n); }
    else if (e.key === "Home") { e.preventDefault(); pick(0); }
    else if (e.key === "End") { e.preventDefault(); pick(n - 1); }
  };
  return (
    <div ref={ref} role="tablist" aria-label="Sort questions" className={cn("flex w-full max-w-xl overflow-x-auto border-b border-border", className)} {...props}>
      {options.map((o, i) => {
        const on = o.id === cur;
        return (
          <button key={o.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" aria-selected={on} tabIndex={on ? 0 : -1} onClick={() => pick(i)} onKeyDown={(e) => onKey(e, i)} className={cn("-mb-px min-h-11 shrink-0 border-b-4 px-3 text-sm sm:px-4", on ? "border-foreground font-semibold text-foreground" : "border-transparent text-muted-foreground hover:text-foreground", focus)}>
            {o.label}{o.count !== undefined && <span className="ml-1.5 rounded-md border border-border px-1.5 text-xs tabular-nums">{o.count}</span>}
          </button>
        );
      })}
    </div>
  );
});
QuestionSortTabs.displayName = "QuestionSortTabs";

export { QuestionSortTabs };
