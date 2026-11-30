"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface SessionPackage {
  id: string;
  name: string;
  detail: string;
  price: number;
}

export interface SessionPackagePickerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  packages?: SessionPackage[];
  defaultId?: string;
  onPackageChange?: (id: string) => void;
}

const DEFAULTS: SessionPackage[] = [
  { id: "mini", name: "Mini", detail: "30 min, 10 edited photos", price: 4500 },
  { id: "classic", name: "Classic", detail: "90 min, 40 edited photos", price: 12000 },
  { id: "full", name: "Full day", detail: "6 hours, 150 edited photos and an album", price: 38000 },
];

/** Session package picker row: pick one photo session package, with detail and price. */
export const SessionPackagePickerRow = React.forwardRef<HTMLDivElement, SessionPackagePickerRowProps>(function SessionPackagePickerRow(
  { className, packages = DEFAULTS, defaultId = "classic", onPackageChange, ...props }, ref
) {
  const [id, setId] = React.useState(defaultId);
  return (
    <div ref={ref} role="radiogroup" aria-label="Session package" className={cn("flex w-full flex-col gap-1.5 py-1.5", className)} {...props}>
      {packages.map((p) => {
        const on = p.id === id;
        return (
          <button key={p.id} type="button" role="radio" aria-checked={on} onClick={() => { setId(p.id); onPackageChange?.(p.id); }} className={cn("flex w-full items-start justify-between gap-3 rounded-md border px-3 py-2 text-left transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-primary bg-primary/10" : "border-border bg-background", FOCUS_RING)}>
            <span className="min-w-0 flex-1">
              <span className="block break-words text-sm font-medium text-foreground">{p.name}</span>
              <span className="block break-words text-xs text-muted-foreground">{p.detail}</span>
            </span>
            <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{p.price.toLocaleString("en-IN")}</span>
          </button>
        );
      })}
    </div>
  );
});
