"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Chevron, useOutsidePress } from "../lib/use-dismiss";
import { useControllable } from "../lib/bff-shared";

export interface FilterOption {
  value: string;
  label: string;
}

export interface MultiSelectFilterButtonProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Button label, e.g. "Status". */
  label: string;
  options: readonly FilterOption[];
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
}

/** A filter chip that opens a checklist. The chip shows how many options are active. */
const MultiSelectFilterButton = React.forwardRef<HTMLDivElement, MultiSelectFilterButtonProps>(
  ({ label, options, value, defaultValue = [], onValueChange, className, ...props }, ref) => {
    const root = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(ref, () => root.current as HTMLDivElement);
    const [sel, setSel] = useControllable<readonly string[]>(value, defaultValue, onValueChange as (v: readonly string[]) => void);
    const [open, setOpen] = React.useState(false);
    const close = React.useCallback(() => setOpen(false), []);
    useOutsidePress(root, open, close);
    const id = React.useId();
    const toggle = (v: string) => setSel(sel.includes(v) ? sel.filter((x) => x !== v) : [...sel, v]);
    return (
      <div ref={root} className={cn("relative inline-block", className)} onKeyDown={(e) => e.key === "Escape" && close()} {...props}>
        <button
          type="button"
          aria-haspopup="true"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className={cn(
            "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            sel.length ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-foreground hover:bg-muted"
          )}
        >
          {label}
          {sel.length > 0 && <span className="grid min-w-5 place-items-center rounded-full bg-primary px-1.5 text-xs text-primary-foreground tabular-nums">{sel.length}</span>}
          <Chevron size={14} />
        </button>
        {open && (
          <div id={id} role="group" aria-label={label} className="absolute left-0 top-full z-20 mt-1 w-56 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg">
            {options.map((o) => (
              <label key={o.value} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 text-sm hover:bg-muted">
                <input type="checkbox" className="size-4 accent-primary" checked={sel.includes(o.value)} onChange={() => toggle(o.value)} />
                {o.label}
              </label>
            ))}
            {sel.length > 0 && (
              <button type="button" onClick={() => setSel([])} className="mt-1 min-h-11 w-full rounded-lg px-3 text-left text-sm text-muted-foreground hover:bg-muted">
                Clear
              </button>
            )}
          </div>
        )}
      </div>
    );
  }
);
MultiSelectFilterButton.displayName = "MultiSelectFilterButton";
export { MultiSelectFilterButton };
