"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface SegmentRuleValue { field: string; operator: string; value: string }
export interface SegmentRuleOption { id: string; label: string }

export interface SegmentRuleRowProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  rule: SegmentRuleValue;
  fields: SegmentRuleOption[];
  operators: SegmentRuleOption[];
  onRuleChange: (next: SegmentRuleValue) => void;
  onRemove?: () => void;
  /** Join word shown before the row, for example "And". Omit on the first row. */
  joiner?: string;
}

const sel = "h-8 min-w-0 appearance-none rounded-md border border-border bg-card px-2 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** One rule of a segment: field, operator and value, with a remove button. */
export const SegmentRuleRow = React.forwardRef<HTMLDivElement, SegmentRuleRowProps>(({ rule, fields, operators, onRuleChange, onRemove, joiner, className, label, ...props }, ref) => (
  <div ref={ref} role="group" aria-label={label ?? "Segment rule"} className={cn("box-border flex w-full items-center gap-2", className)} {...props}>
    {joiner !== undefined && <span className="w-10 shrink-0 text-[11px] font-semibold uppercase text-muted-foreground">{joiner}</span>}
    <select aria-label="Field" value={rule.field} onChange={(e) => onRuleChange({ ...rule, field: e.target.value })} className={cn(sel, "flex-1")}>{fields.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}</select>
    <select aria-label="Operator" value={rule.operator} onChange={(e) => onRuleChange({ ...rule, operator: e.target.value })} className={cn(sel, "w-28")}>{operators.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}</select>
    <input aria-label="Value" value={rule.value} onChange={(e) => onRuleChange({ ...rule, value: e.target.value })} className={cn(sel, "box-border w-24")} />
    {onRemove && <button type="button" aria-label="Remove rule" onClick={onRemove} className="size-7 shrink-0 appearance-none rounded-md border-0 bg-transparent p-0 text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><span aria-hidden="true">✕</span></button>}
  </div>
));
SegmentRuleRow.displayName = "SegmentRuleRow";
