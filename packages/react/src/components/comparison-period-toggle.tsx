"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface ComparisonOption { id: string; label: string }

export interface ComparisonPeriodToggleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  enabled?: boolean;
  defaultEnabled?: boolean;
  onEnabledChange?: (enabled: boolean) => void;
  options?: ComparisonOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Switch text. Default "Compare". */
  label?: string;
}

const DEFAULTS: ComparisonOption[] = [{ id: "previous-period", label: "Previous period" }, { id: "previous-year", label: "Previous year" }];

/** A Compare switch plus a choice of what to compare against. The choices show only while the switch is on, as a radio group, so arrow keys work natively. Controlled or uncontrolled. */
export function ComparisonPeriodToggle({ enabled, defaultEnabled = false, onEnabledChange, options = DEFAULTS, value, defaultValue, onValueChange, label = "Compare", className, ...props }: ComparisonPeriodToggleProps) {
  const [on, setOn] = useControllable<boolean>(enabled, defaultEnabled, onEnabledChange);
  const [sel, setSel] = useControllable<string>(value, defaultValue ?? options[0]?.id ?? "", onValueChange);
  const name = React.useId();
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)} {...props}>
      <button type="button" role="switch" aria-checked={on} onClick={() => setOn(!on)} className="inline-flex min-h-11 items-center gap-3 rounded-lg px-1 text-sm font-medium focus-visible:outline-2 focus-visible:outline-ring">
        <span aria-hidden className={cn("relative inline-flex h-6 w-10 shrink-0 rounded-full border border-border transition-colors motion-reduce:transition-none", on ? "bg-primary" : "bg-muted")}>
          <span className={cn("absolute top-0.5 size-4.5 rounded-full bg-background shadow transition-transform motion-reduce:transition-none", on ? "translate-x-[18px]" : "translate-x-0.5")} style={{ width: 18, height: 18 }} />
        </span>
        {label}
      </button>
      {on && (
        <div role="radiogroup" aria-label="Compare against" className="inline-flex rounded-lg border border-border bg-card p-0.5 text-sm">
          {options.map((o) => (
            <label key={o.id} className={cn("inline-flex min-h-10 cursor-pointer items-center rounded-md px-3 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring", sel === o.id ? "bg-muted font-medium" : "text-muted-foreground")}>
              <input type="radio" name={name} value={o.id} checked={sel === o.id} onChange={() => setSel(o.id)} className="sr-only" />
              {o.label}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
