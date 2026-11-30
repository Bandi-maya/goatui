"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CheckboxTreeItem {
  value: string;
  label: React.ReactNode;
  disabled?: boolean;
}

export interface CheckboxTreeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Label of the parent checkbox that selects everything. */
  label: React.ReactNode;
  items: readonly CheckboxTreeItem[];
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
}

const box = "size-4 shrink-0 cursor-pointer accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed";

/** Parent checkbox with children. The parent shows the indeterminate state when only some are selected. */
const CheckboxTree = React.forwardRef<HTMLDivElement, CheckboxTreeProps>(({ label, items, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(defaultValue ? [...defaultValue] : []);
  const selected = value ? [...value] : inner;
  const enabled = items.filter((i) => !i.disabled).map((i) => i.value);
  const locked = items.filter((i) => i.disabled && selected.includes(i.value)).map((i) => i.value);
  const chosen = enabled.filter((v) => selected.includes(v));
  const all = enabled.length > 0 && chosen.length === enabled.length;
  const some = chosen.length > 0 && !all;
  const parent = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => {
    if (parent.current) parent.current.indeterminate = some;
  }, [some]);
  const commit = (next: string[]) => {
    if (!value) setInner(next);
    onValueChange?.(next);
  };
  const id = React.useId();
  return (
    <div ref={ref} role="group" className={cn("space-y-1 text-sm", className)} {...props}>
      <label className="flex min-h-9 cursor-pointer items-center gap-2.5 font-medium">
        <input ref={parent} type="checkbox" aria-checked={some ? "mixed" : all} checked={all} onChange={() => commit(all ? locked : [...locked, ...enabled])} className={box} />
        {label}
      </label>
      <div className="ml-2 space-y-0.5 border-l border-border pl-4">
        {items.map((i) => (
          <label key={i.value} htmlFor={`${id}-${i.value}`} className={cn("flex min-h-9 cursor-pointer items-center gap-2.5 text-muted-foreground", i.disabled && "cursor-not-allowed opacity-50")}>
            <input
              id={`${id}-${i.value}`}
              type="checkbox"
              disabled={i.disabled}
              checked={selected.includes(i.value)}
              onChange={() => commit(selected.includes(i.value) ? selected.filter((v) => v !== i.value) : [...selected, i.value])}
              className={box}
            />
            {i.label}
          </label>
        ))}
      </div>
    </div>
  );
});
CheckboxTree.displayName = "CheckboxTree";

export { CheckboxTree };
