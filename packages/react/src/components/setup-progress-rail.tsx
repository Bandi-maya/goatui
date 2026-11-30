import * as React from "react";
import { cn } from "../lib/utils";

export type SetupStepStatus = "done" | "current" | "todo" | "skipped";

export interface SetupRailStep {
  id: string;
  label: string;
  description?: string;
  status: SetupStepStatus;
}

export interface SetupProgressRailProps extends Omit<React.HTMLAttributes<HTMLElement>, "children" | "onSelect"> {
  steps: readonly SetupRailStep[];
  /** Makes finished and skipped steps pressable, so people can go back. */
  onSelect?: (id: string) => void;
}

/** Vertical setup rail with a percent-done header. Status is spelled out in text for screen readers. Skipped steps do not count as done. */
const SetupProgressRail = React.forwardRef<HTMLElement, SetupProgressRailProps>(({ steps, onSelect, className, ...props }, ref) => {
  const done = steps.filter((s) => s.status === "done").length;
  const pct = steps.length === 0 ? 0 : Math.round((done / steps.length) * 100);
  return (
    <nav ref={ref} aria-label="Setup progress" className={cn("w-64", className)} {...props}>
      <p className="mb-3 text-xs text-muted-foreground"><span className="font-semibold tabular-nums text-foreground">{pct}%</span> set up</p>
      <ol>
        {steps.map((s, i) => {
          const pressable = !!onSelect && (s.status === "done" || s.status === "skipped");
          const dot = (
            <span aria-hidden className={cn("relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border-2 text-[11px]", s.status === "done" || s.status === "current" ? "border-primary bg-primary text-primary-foreground" : s.status === "skipped" ? "border-dashed border-muted-foreground bg-background" : "border-border bg-background", s.status === "current" && "ring-4 ring-primary/20")}>{s.status === "done" ? "✓" : s.status === "current" ? i + 1 : ""}</span>
          );
          const text = (
            <span className="min-w-0 text-left">
              <span className={cn("block text-sm", s.status === "todo" ? "text-muted-foreground" : "font-medium")}>{s.label}<span className="sr-only"> ({s.status === "current" ? "current step" : s.status})</span></span>
              {s.description && s.status === "current" && <span className="block text-xs text-muted-foreground">{s.description}</span>}
            </span>
          );
          return (
            <li key={s.id} aria-current={s.status === "current" ? "step" : undefined} data-status={s.status} className="relative pb-4 last:pb-0">
              {i < steps.length - 1 && <span aria-hidden className={cn("absolute left-[11px] top-6 h-[calc(100%-1.5rem)] w-0.5", s.status === "done" ? "bg-primary" : "bg-border")} />}
              {pressable ? <button type="button" onClick={() => onSelect(s.id)} className="flex w-full cursor-pointer items-start gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{dot}{text}</button> : <div className="flex items-start gap-3">{dot}{text}</div>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
});
SetupProgressRail.displayName = "SetupProgressRail";

export { SetupProgressRail };
