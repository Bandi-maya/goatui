"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Switch } from "./switch";
import { ChevronRightIcon, SunIcon, ZapIcon } from "../lib/icons";

export interface AutomationRuleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  triggerLabel?: string;
  actionLabel?: string;
  enabled?: boolean;
  lastRunLabel?: string;
  onToggle?: (enabled: boolean) => void;
}

const AutomationRuleRow = React.forwardRef<HTMLDivElement, AutomationRuleRowProps>(
  ({ triggerLabel = "At sunset", actionLabel = "Porch lights to 30%", enabled = true, lastRunLabel = "Last run yesterday 7:12 PM", onToggle, className, ...props }, ref) => {
    const [isOn, setIsOn] = React.useState(enabled);

    return (
      <div
        ref={ref}
        className={cn("flex w-full max-w-[380px] items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-sm", className)}
        {...props}
      >
        <span className="flex min-w-0 flex-1 items-center gap-2">
          <span className="flex items-center gap-1 rounded-full bg-warning/15 px-2 py-1 text-[11px] font-medium text-warning">
            <SunIcon className="h-3 w-3" />
            {triggerLabel}
          </span>
          <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          <span className="flex min-w-0 items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-[11px] font-medium text-primary">
            <ZapIcon className="h-3 w-3 shrink-0" />
            <span className="truncate">{actionLabel}</span>
          </span>
        </span>
        <span className="text-right">
          <Switch
            checked={isOn}
            onCheckedChange={(next) => {
              setIsOn(next);
              onToggle?.(next);
            }}
            aria-label="Enable rule"
          />
          <span className="mt-1 block text-[10px] text-muted-foreground">{isOn ? lastRunLabel : "Paused"}</span>
        </span>
      </div>
    );
  }
);
AutomationRuleRow.displayName = "AutomationRuleRow";

export { AutomationRuleRow };
