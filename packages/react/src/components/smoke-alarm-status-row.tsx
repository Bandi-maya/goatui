"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon } from "../lib/icons";

export interface AlarmDevice {
  id: string;
  name: string;
  kind: "smoke" | "co";
  ok: boolean;
  lastTested: string;
}

const DEFAULT_ALARMS: AlarmDevice[] = [
  { id: "a1", name: "Kitchen", kind: "smoke", ok: true, lastTested: "Mar 2" },
  { id: "a2", name: "Bedroom", kind: "smoke", ok: true, lastTested: "Mar 2" },
  { id: "a3", name: "Garage", kind: "co", ok: false, lastTested: "Nov 12" },
];

/** Smoke and CO alarm status with a self-test action. */
export interface SmokeAlarmStatusRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onTest"> {
  alarms?: AlarmDevice[];
  onTest?: (id: string) => void;
}

export const SmokeAlarmStatusRow = React.forwardRef<HTMLDivElement, SmokeAlarmStatusRowProps>(
  function SmokeAlarmStatusRow(
    { className, alarms = DEFAULT_ALARMS, onTest, ...props },
    ref
  ) {
    const [tested, setTested] = React.useState<Set<string>>(new Set());
    const issues = alarms.filter((a) => !a.ok && !tested.has(a.id));

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="font-serif text-lg text-foreground">Smoke and CO</h4>
          <span className={cn("text-xs", issues.length > 0 ? "text-warning" : "text-success")}>
            {issues.length > 0 ? `${issues.length} needs a test` : "all clear"}
          </span>
        </div>
        <ul className="mt-3 space-y-2">
          {alarms.map((a) => {
            const healthy = a.ok || tested.has(a.id);
            return (
              <li key={a.id} className="flex items-center gap-3 text-sm">
                <span
                  className={cn(
                    "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                    healthy ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                  )}
                  aria-hidden="true"
                >
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-foreground">{a.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {a.kind === "co" ? "Carbon monoxide" : "Smoke"} · tested {tested.has(a.id) ? "just now" : a.lastTested}
                  </span>
                </span>
                {!healthy && (
                  <button
                    type="button"
                    onClick={() => {
                      setTested(new Set(tested).add(a.id));
                      onTest?.(a.id);
                    }}
                    className="shrink-0 rounded-full border border-border bg-transparent px-2.5 py-1 text-[11px] font-medium text-foreground"
                  >
                    Test now
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);

export default SmokeAlarmStatusRow;
