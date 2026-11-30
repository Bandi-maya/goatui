"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EcoActionRowProps {
  title: string;
  /** Estimated CO2e saved when done, in kg. */
  savingKg?: number;
  hint?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

/** Daily eco action. The whole row toggles; the saving is written and counted as done only when ticked. */
function EcoActionRow({ title, savingKg, hint, checked, defaultChecked = false, onCheckedChange, className }: EcoActionRowProps) {
  const [inner, setInner] = React.useState(defaultChecked);
  const on = checked ?? inner;
  const id = React.useId();
  return (
    <label htmlFor={id} className={cn("flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground transition-colors hover:bg-muted has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring", className)}>
      <input id={id} type="checkbox" checked={on} onChange={(e) => { if (checked === undefined) setInner(e.target.checked); onCheckedChange?.(e.target.checked); }} className="h-5 w-5 accent-primary" />
      <span className="min-w-0 flex-1"><span className={cn("block text-sm font-medium", on ? "text-muted-foreground line-through" : "text-foreground")}>{title}</span>{hint && <span className="block text-xs text-muted-foreground">{hint}</span>}</span>
      {savingKg !== undefined && <span className={cn("text-xs tabular-nums", on ? "font-medium text-success" : "text-muted-foreground")}>{on ? `Saved ${savingKg} kg` : `Saves ${savingKg} kg`}</span>}
    </label>
  );
}

export { EcoActionRow };
