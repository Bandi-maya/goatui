"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export type PolicySeverity = "info" | "warning" | "blocking";
export interface PolicyFlagRowProps extends Base {
  title: string;
  severity: PolicySeverity;
  /** Policy area, for example "Data safety". */
  area?: string;
  onFix?: () => void;
}

const SEV: Record<PolicySeverity, { word: string; cls: string }> = { info: { word: "Info", cls: "bg-muted" }, warning: { word: "Warning", cls: "bg-warning/20" }, blocking: { word: "Blocks release", cls: "bg-destructive/15" } };

/** Policy compliance flag with a severity word. */
export const PolicyFlagRow = React.forwardRef<HTMLDivElement, PolicyFlagRowProps>(({ title, severity, area, onFix, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1 overflow-hidden"><p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? title}</p>{area && <p className="m-0 truncate text-xs text-muted-foreground">{area}</p>}</div>
    <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", SEV[severity].cls)}>{SEV[severity].word}</span>
    {onFix && <button type="button" onClick={onFix} aria-label={`Fix: ${title}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Fix</button>}
  </div>
));
PolicyFlagRow.displayName = "PolicyFlagRow";
