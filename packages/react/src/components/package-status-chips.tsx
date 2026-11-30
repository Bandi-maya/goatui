"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";

export interface PackageStatusCount {
  id: string;
  label: string;
  count?: number;
  tone?: "default" | "success" | "warning" | "destructive";
}

export interface PackageStatusChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  statuses?: PackageStatusCount[];
  /** Selected status id; undefined/null = all. */
  value?: string;
  defaultValue?: string;
  onChange?: (statusId: string | undefined) => void;
  allLabel?: string;
}

const TONE: Record<string, string> = {
  default: "data-[on=true]:bg-primary data-[on=true]:text-primary-foreground",
  success: "data-[on=true]:bg-success data-[on=true]:text-success-foreground",
  warning: "data-[on=true]:bg-warning data-[on=true]:text-warning-foreground",
  destructive: "data-[on=true]:bg-destructive data-[on=true]:text-destructive-foreground",
};

/** Package status filter chips with counts; toggling the active chip clears the filter. */
export const PackageStatusChips = React.forwardRef<HTMLDivElement, PackageStatusChipsProps>(function PackageStatusChips(
  { className, statuses = [], value, defaultValue, onChange, allLabel = "All", ...props }, ref
) {
  const [sel, setSel] = useControllable<string | undefined>(value, defaultValue, onChange);

  const chip = (id: string | undefined, label: React.ReactNode, tone: string = "default") => {
    const on = sel === id || (id === undefined && sel === undefined);
    return (
      <button
        key={id ?? "all"}
        type="button"
        data-on={on}
        aria-pressed={on}
        onClick={() => setSel(id)}
        className={cn("inline-flex min-h-8 items-center gap-1.5 rounded-full border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted", TONE[tone], FOCUS_RING)}
      >
        {label}
      </button>
    );
  };

  const total = statuses.reduce((n, s) => n + (s.count ?? 0), 0);
  return (
    <div ref={ref} role="group" aria-label="Filter by status" className={cn("flex flex-wrap gap-2", className)} {...props}>
      {chip(undefined, <>{allLabel}{statuses.some((s) => s.count != null) && <span className="tabular-nums opacity-70">{total}</span>}</>)}
      {statuses.map((s) => chip(s.id, <>{s.label}{s.count != null && <span className="tabular-nums opacity-70">{s.count}</span>}</>, s.tone))}
    </div>
  );
});
