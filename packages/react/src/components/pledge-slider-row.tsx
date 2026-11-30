"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { smallBtn } from "../lib/status-kit";

export interface PledgeSliderRowProps {
  label: string;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  /** Pledge currently on record. */
  current?: number;
  defaultValue?: number;
  onCommit?: (value: number) => void;
  className?: string;
}

/** A goal pledge. Native range input (arrows, Home, End work), the value is written next to it, and Save pledge commits it. */
function PledgeSliderRow({ label, min, max, step = 1, unit = "", current, defaultValue, onCommit, className }: PledgeSliderRowProps) {
  const id = React.useId();
  const [v, setV] = React.useState(defaultValue ?? current ?? min);
  const [saved, setSaved] = React.useState<number | undefined>(current);
  const dirty = saved !== v;
  return (
    <div className={cn("space-y-2 rounded-2xl border border-border bg-card p-3 text-card-foreground", className)}>
      <div className="flex items-baseline justify-between"><label htmlFor={id} className="text-sm font-medium text-foreground">{label}</label><span className="text-sm tabular-nums text-foreground">{v} {unit}</span></div>
      <input id={id} type="range" min={min} max={max} step={step} value={v} onChange={(e) => setV(Number(e.target.value))} aria-valuetext={`${v} ${unit}`} className="h-11 w-full accent-primary" />
      <div className="flex items-center gap-3"><span className="flex-1 text-xs text-muted-foreground">{saved === undefined ? "No pledge yet" : dirty ? `Pledged ${saved} ${unit}, unsaved change` : `Pledged ${saved} ${unit}`}</span>
        <button type="button" disabled={!dirty} className={cn(smallBtn, "bg-primary text-primary-foreground hover:bg-primary")} onClick={() => { setSaved(v); onCommit?.(v); }}>Save pledge</button></div>
    </div>
  );
}

export { PledgeSliderRow };
