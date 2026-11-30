"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GridIcon, ListIcon, useControllable } from "../lib/bff-shared";

export interface ViewSwitchOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export interface ViewSwitchProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Defaults to grid and list. */
  options?: readonly ViewSwitchOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
}

const DEFAULT: ViewSwitchOption[] = [
  { value: "grid", label: "Grid view", icon: <GridIcon /> },
  { value: "list", label: "List view", icon: <ListIcon /> },
];

/** Icon-only toggle between views. Arrow keys move between options. */
const ViewSwitch = React.forwardRef<HTMLDivElement, ViewSwitchProps>(({ options = DEFAULT, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [v, setV] = useControllable(value, defaultValue ?? options[0].value, onValueChange);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <div ref={ref} role="radiogroup" className={cn("inline-flex gap-1 rounded-xl border border-border bg-muted p-1", className)} {...props}>
      {options.map((o, i) => (
        <button
          key={o.value}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="radio"
          aria-checked={v === o.value}
          aria-label={o.label}
          tabIndex={v === o.value ? 0 : -1}
          onClick={() => setV(o.value)}
          onKeyDown={(e) => {
            const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
            if (!d) return;
            e.preventDefault();
            const n = (i + d + options.length) % options.length;
            setV(options[n].value);
            refs.current[n]?.focus();
          }}
          className={cn(
            "grid h-9 w-11 place-items-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            v === o.value ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
          )}
        >
          {o.icon}
        </button>
      ))}
    </div>
  );
});
ViewSwitch.displayName = "ViewSwitch";
export { ViewSwitch };
