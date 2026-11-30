"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OnboardingTaskRowProps {
  title: string;
  owner?: string;
  /** Due date, shown as given. */
  due?: string;
  overdue?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  description?: string;
  className?: string;
}

/** New hire checklist item. The whole row is the checkbox target; overdue is written out. */
function OnboardingTaskRow({ title, owner, due, overdue, checked, defaultChecked = false, onCheckedChange, description, className }: OnboardingTaskRowProps) {
  const [inner, setInner] = React.useState(defaultChecked);
  const on = checked ?? inner;
  const id = React.useId();
  return (
    <label htmlFor={id} className={cn("flex min-h-11 cursor-pointer items-start gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground transition-colors hover:bg-muted has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring", className)}>
      <input id={id} type="checkbox" checked={on} onChange={(e) => { if (checked === undefined) setInner(e.target.checked); onCheckedChange?.(e.target.checked); }} className="mt-1 h-5 w-5 accent-primary" />
      <span className="min-w-0 flex-1">
        <span className={cn("block text-sm font-medium", on ? "text-muted-foreground line-through" : "text-foreground")}>{title}</span>
        {description && <span className="block text-xs text-muted-foreground">{description}</span>}
        <span className="mt-1 flex flex-wrap gap-x-3 text-xs text-muted-foreground">
          {owner && <span>Owner: {owner}</span>}
          {due && <span>Due {due}</span>}
          {on ? <span className="text-success">Done</span> : overdue ? <span className="text-destructive">Overdue</span> : null}
        </span>
      </span>
    </label>
  );
}

export { OnboardingTaskRow };
