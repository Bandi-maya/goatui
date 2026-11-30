"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface BranchQuestion {
  id: string;
  label: string;
}
export interface BranchRule {
  questionId: string;
  op: "is" | "is-not" | "contains" | "greater" | "less";
  value: string;
  action: "jump" | "end" | "hide";
  targetId?: string;
}
export interface BranchingRuleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  rule: BranchRule;
  onChange: (rule: BranchRule) => void;
  onRemove?: () => void;
  /** Questions to test and to jump to. */
  questions: BranchQuestion[];
  /** Position shown in labels, from 1. */
  index?: number;
}

const OPS: Array<[BranchRule["op"], string]> = [["is", "is"], ["is-not", "is not"], ["contains", "contains"], ["greater", "is greater than"], ["less", "is less than"]];
const ACTIONS: Array<[BranchRule["action"], string]> = [["jump", "jump to"], ["hide", "hide"], ["end", "end the survey"]];
const sel = "h-8 rounded-md border border-border bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** One logic rule: "If [question] [is] [value] then [jump to] [question]". Choosing "end the survey" hides the target. */
const BranchingRuleRow = React.forwardRef<HTMLDivElement, BranchingRuleRowProps>(
  ({ rule, onChange, onRemove, questions, index = 1, className, ...props }, ref) => {
    const set = (p: Partial<BranchRule>) => onChange({ ...rule, ...p });
    return (
      <div ref={ref} role="group" aria-label={`Rule ${index}`} className={cn("flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card p-2 text-sm text-card-foreground", className)} {...props}>
        <span className="font-medium text-muted-foreground">If</span>
        <select aria-label={`Rule ${index} question`} value={rule.questionId} onChange={(e) => set({ questionId: e.target.value })} className={sel}>{questions.map((q) => <option key={q.id} value={q.id}>{q.label}</option>)}</select>
        <select aria-label={`Rule ${index} condition`} value={rule.op} onChange={(e) => set({ op: e.target.value as BranchRule["op"] })} className={sel}>{OPS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        <input aria-label={`Rule ${index} value`} value={rule.value} onChange={(e) => set({ value: e.target.value })} placeholder="value" className={cn(sel, "w-28")} />
        <span className="font-medium text-muted-foreground">then</span>
        <select aria-label={`Rule ${index} action`} value={rule.action} onChange={(e) => set({ action: e.target.value as BranchRule["action"] })} className={sel}>{ACTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        {rule.action !== "end" ? (
          <select aria-label={`Rule ${index} target`} value={rule.targetId ?? ""} onChange={(e) => set({ targetId: e.target.value })} className={sel}>
            <option value="" disabled>Choose question</option>
            {questions.map((q) => <option key={q.id} value={q.id}>{q.label}</option>)}
          </select>
        ) : null}
        {onRemove ? <button type="button" aria-label={`Remove rule ${index}`} onClick={onRemove} className="ml-auto grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">×</button> : null}
      </div>
    );
  }
);
BranchingRuleRow.displayName = "BranchingRuleRow";
export { BranchingRuleRow };
