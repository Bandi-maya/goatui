"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface GhostComboboxProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: string[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called when the ghost completion is accepted. */
  onAccept?: (value: string) => void;
  label?: string;
  placeholder?: string;
}

const DEMO_OPTIONS = ["Bangalore", "Bhopal", "Chennai", "Chandigarh", "Delhi", "Goa", "Hyderabad", "Jaipur", "Kochi", "Mumbai", "Pune"];

/** Ghost-text autocomplete: the rest of the best match appears faded; Tab or ArrowRight accepts. Migration of gallery ComboboxBatchFR GhostCombobox. */
const GhostCombobox = React.forwardRef<HTMLDivElement, GhostComboboxProps>(
  (
    { options = DEMO_OPTIONS, value, defaultValue = "", onValueChange, onAccept, label = "City", placeholder = "Where to?", className, ...props },
    ref
  ) => {
    const [q, setQ] = useControllable(value, defaultValue, onValueChange);
    const [picked, setPicked] = React.useState("");
    const m = q ? options.find((x) => x.toLowerCase().startsWith(q.toLowerCase())) : undefined;
    const accept = () => {
      if (m) {
        setQ(m);
        setPicked(m);
        onAccept?.(m);
      }
    };
    return (
      <div ref={ref} className={cn("w-full max-w-[300px]", className)} {...props}>
        <div className="relative">
          <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center px-3 text-sm">
            <span className="invisible whitespace-pre">{q}</span>
            <span className="text-muted-foreground/60">{m ? m.slice(q.length) : ""}</span>
          </div>
          <input
            role="combobox"
            aria-expanded={!!m}
            aria-autocomplete="inline"
            aria-label={label}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPicked("");
            }}
            onKeyDown={(e) => {
              if ((e.key === "Tab" || e.key === "ArrowRight") && m && m !== q) {
                e.preventDefault();
                accept();
              }
              if (e.key === "Enter") accept();
            }}
            placeholder={placeholder}
            className={cn(
              "min-h-11 w-full rounded-xl border border-border bg-transparent px-3 text-sm text-foreground placeholder:text-muted-foreground",
              FOCUS_RING
            )}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
          <span>{m && m !== q ? "Tab to accept" : "\u00a0"}</span>
          <span aria-live="polite">{picked ? `Going to ${picked}` : ""}</span>
        </div>
      </div>
    );
  }
);
GhostCombobox.displayName = "GhostCombobox";

export { GhostCombobox };
