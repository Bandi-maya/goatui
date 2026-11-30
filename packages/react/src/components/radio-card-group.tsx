"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface RadioCardOption {
  value: string;
  title: string;
  description?: string;
  /** Right-aligned detail such as a price. */
  meta?: string;
  disabled?: boolean;
}

export interface RadioCardGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: readonly RadioCardOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
}

/** Pick one plan or option from large cards. Native radios underneath, so arrow keys and forms work. */
const RadioCardGroup = React.forwardRef<HTMLDivElement, RadioCardGroupProps>(({ options, value, defaultValue = "", onValueChange, name, className, ...props }, ref) => {
  const [v, setV] = useControllable(value, defaultValue, onValueChange);
  const auto = React.useId();
  return (
    <div ref={ref} role="radiogroup" className={cn("grid gap-3", className)} {...props}>
      {options.map((o) => (
        <label
          key={o.value}
          className={cn(
            "flex min-h-14 cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors focus-within:ring-2 focus-within:ring-ring has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
            v === o.value ? "border-primary bg-primary/5" : "border-border bg-card hover:bg-muted/50"
          )}
        >
          <input type="radio" name={name ?? auto} value={o.value} checked={v === o.value} disabled={o.disabled} onChange={() => setV(o.value)} className="mt-1 size-4 accent-primary" />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-medium text-foreground">{o.title}</span>
            {o.description && <span className="block text-xs text-muted-foreground">{o.description}</span>}
          </span>
          {o.meta && <span className="text-sm font-semibold tabular-nums text-foreground">{o.meta}</span>}
        </label>
      ))}
    </div>
  );
});
RadioCardGroup.displayName = "RadioCardGroup";
export { RadioCardGroup };
