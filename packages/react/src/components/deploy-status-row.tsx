"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { pillButton } from "../lib/dev-utils";

export interface DeployStatusRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  name: string;
  environment?: string;
  status: "queued" | "building" | "ready" | "failed";
  commit?: string;
  time?: string;
  onRetry?: () => void;
}

const LABEL = { queued: "Queued", building: "Building", ready: "Ready", failed: "Failed" } as const;

/** A deployment line. The status is written out. A failed deploy can offer a retry. */
const DeployStatusRow = React.forwardRef<HTMLDivElement, DeployStatusRowProps>(({ name, environment, status, commit, time, onRetry, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-[560px] items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
    <span aria-hidden="true" className={cn("size-2.5 shrink-0 rounded-full", status === "ready" ? "bg-success" : status === "failed" ? "bg-destructive" : "bg-warning", status === "building" && "animate-pulse motion-reduce:animate-none")} />
    <div className="min-w-0 flex-1">
      <strong className="block truncate text-sm">{name}{environment ? <span className="font-normal text-muted-foreground"> · {environment}</span> : null}</strong>
      <span className="text-xs text-muted-foreground">{[commit, time].filter(Boolean).join(" · ")}</span>
    </div>
    <span role="status" className={cn("shrink-0 text-xs font-semibold", status === "failed" ? "text-destructive" : status === "ready" ? "text-success" : "text-warning")}>{LABEL[status]}</span>
    {status === "failed" && onRetry ? <button type="button" onClick={onRetry} className={cn(pillButton, "bg-secondary text-secondary-foreground")}>Retry</button> : null}
  </div>
));
DeployStatusRow.displayName = "DeployStatusRow";

export { DeployStatusRow };
