"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing, useControllable } from "../lib/iot-utils";

export interface AutomationOption {
  id: string;
  label: string;
}

export interface AutomationValue {
  trigger: string;
  action: string;
}

export interface AutomationBuilderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange" | "defaultValue"> {
  triggers: readonly AutomationOption[];
  actions: readonly AutomationOption[];
  value?: AutomationValue;
  defaultValue?: AutomationValue;
  onValueChange?: (value: AutomationValue) => void;
  onRemove?: () => void;
}

const select = cn("min-h-11 min-w-0 flex-1 rounded-xl border border-border bg-secondary px-3 text-sm text-secondary-foreground", focusRing);

/** One "when this, do that" automation rule built from two native selects. */
const AutomationBuilderRow = React.forwardRef<HTMLDivElement, AutomationBuilderRowProps>(({ triggers, actions, value, defaultValue, onValueChange, onRemove, className, ...props }, ref) => {
  const [v, setV] = useControllable<AutomationValue>(value, defaultValue ?? { trigger: triggers[0]?.id ?? "", action: actions[0]?.id ?? "" }, onValueChange);
  return (
    <div ref={ref} className={cn("flex w-full max-w-[560px] flex-wrap items-center gap-2 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
      <label className="flex min-w-[10rem] flex-1 items-center gap-2 text-xs font-semibold text-muted-foreground">
        When
        <select aria-label="When" value={v.trigger} onChange={(e) => setV({ ...v, trigger: e.target.value })} className={select}>
          {triggers.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
      </label>
      <label className="flex min-w-[10rem] flex-1 items-center gap-2 text-xs font-semibold text-muted-foreground">
        Then
        <select aria-label="Then" value={v.action} onChange={(e) => setV({ ...v, action: e.target.value })} className={select}>
          {actions.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
        </select>
      </label>
      {onRemove ? <button type="button" aria-label="Remove automation" onClick={onRemove} className={cn("grid size-11 place-items-center rounded-full text-muted-foreground transition-transform active:scale-[0.94]", focusRing)}>×</button> : null}
    </div>
  );
});
AutomationBuilderRow.displayName = "AutomationBuilderRow";

export { AutomationBuilderRow };
