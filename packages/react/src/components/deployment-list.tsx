"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { RefreshIcon } from "../lib/icons";

export type DeployStatus = "success" | "failed" | "running";

export interface Deployment {
  id: string;
  env: "Production" | "Staging" | "Preview";
  commit: string;
  message: string;
  author: string;
  time: string;
  status: DeployStatus;
}

export interface DeploymentListProps extends React.HTMLAttributes<HTMLDivElement> {
  deploys?: Deployment[];
  title?: string;
  onRollback?: (id: Deployment["id"]) => void;
}

const DEFAULT_DEPLOYS: Deployment[] = [
  { id: "dep1", env: "Production", commit: "a41c9e2", message: "Fix invoice totals", author: "Maya", time: "12m ago", status: "success" },
  { id: "dep2", env: "Staging", commit: "b77d001", message: "New onboarding copy", author: "Tom", time: "1h ago", status: "running" },
  { id: "dep3", env: "Production", commit: "9c0f3aa", message: "Bump rate limits", author: "Priya", time: "3h ago", status: "failed" },
];

const DOT: Record<DeployStatus, string> = {
  success: "bg-success",
  failed: "bg-destructive",
  running: "bg-warning",
};

const DeploymentList = React.forwardRef<HTMLDivElement, DeploymentListProps>(
  ({ className, deploys = DEFAULT_DEPLOYS, title = "Deployments", onRollback, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
        "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
        className
      )}
      {...props}
    >
      <h3 className="mb-2 font-serif text-lg text-foreground">{title}</h3>
      <ul className="divide-y divide-dashed divide-border">
        {deploys.map((d) => (
          <li key={d.id} className="flex min-h-11 items-center gap-2 py-2">
            <span className={cn("h-2 w-2 shrink-0 rounded-full", DOT[d.status])} aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-foreground">{d.message}</p>
              <p className="text-[11px] text-muted-foreground">
                {d.env} · <span className="font-mono">{d.commit}</span> · {d.author} · {d.time}
              </p>
            </div>
            {d.env === "Production" && d.status === "success" && (
              <button
                type="button"
                onClick={() => onRollback?.(d.id)}
                className="flex min-h-11 items-center gap-1 rounded px-2 text-xs text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
              >
                <RefreshIcon className="h-3.5 w-3.5" />
                Rollback
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
);
DeploymentList.displayName = "DeploymentList";

export { DeploymentList };
