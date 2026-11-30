"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/dev-utils";

export interface SandboxTestToggleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  /** True for test mode. */
  testMode?: boolean;
  defaultTestMode?: boolean;
  onTestModeChange?: (testMode: boolean) => void;
}

/** A live and test mode switch with a line that says what the mode means. */
const SandboxTestToggle = React.forwardRef<HTMLDivElement, SandboxTestToggleProps>(({ testMode, defaultTestMode = true, onTestModeChange, className, ...props }, ref) => {
  const [test, setTest] = useControllable(testMode, defaultTestMode, onTestModeChange);
  return (
    <div ref={ref} className={cn("flex w-full max-w-[420px] items-center gap-3 rounded-2xl border bg-card p-3 text-card-foreground", test ? "border-warning" : "border-border", className)} {...props}>
      <div className="min-w-0 flex-1">
        <strong className="block text-sm">{test ? "Test mode" : "Live mode"}</strong>
        <span role="status" className="text-xs text-muted-foreground">{test ? "Requests use test data. Nothing is charged or sent." : "Requests affect real data."}</span>
      </div>
      <button type="button" role="switch" aria-checked={test} aria-label="Test mode" onClick={() => setTest(!test)} className={cn("relative grid h-11 w-14 shrink-0 place-items-center rounded-full", focusRing)}>
        <span aria-hidden="true" className={cn("h-7 w-12 rounded-full transition-colors motion-reduce:transition-none", test ? "bg-warning" : "bg-secondary")} />
        <span aria-hidden="true" className={cn("absolute size-5 rounded-full bg-background shadow transition-transform motion-reduce:transition-none", test ? "translate-x-2.5" : "-translate-x-2.5")} />
      </button>
    </div>
  );
});
SandboxTestToggle.displayName = "SandboxTestToggle";

export { SandboxTestToggle };
