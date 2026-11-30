"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface FillBlankSentenceProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Sentence with blanks written as {{answer}}. */
  template: string;
  /** Ignore case when checking. */
  ignoreCase?: boolean;
  onCheck?: (correct: boolean) => void;
}

/** A sentence with inline inputs. Check marks each blank right or wrong, and Reset clears them. Inputs size to the answer. */
const FillBlankSentence = React.forwardRef<HTMLDivElement, FillBlankSentenceProps>(({ template, ignoreCase = true, onCheck, className, ...props }, ref) => {
  const parts = template.split(/(\{\{[^}]+\}\})/g);
  const answers = parts.filter((p) => p.startsWith("{{")).map((p) => p.slice(2, -2));
  const [vals, setVals] = React.useState<string[]>(() => answers.map(() => ""));
  const [checked, setChecked] = React.useState(false);
  const norm = (s: string) => (ignoreCase ? s.trim().toLowerCase() : s.trim());
  const ok = answers.map((a, i) => norm(a) === norm(vals[i] ?? ""));
  let b = -1;
  return (
    <div ref={ref} className={cn("rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="text-base leading-9 text-foreground">
        {parts.map((p, i) => {
          if (!p.startsWith("{{")) return <React.Fragment key={i}>{p}</React.Fragment>;
          b += 1; const k = b;
          return <input key={i} aria-label={`Blank ${k + 1}`} value={vals[k] ?? ""} onChange={(e) => { setChecked(false); setVals((v) => v.map((x, j) => (j === k ? e.target.value : x))); }} style={{ width: `${Math.max(answers[k].length, 4) + 2}ch` }} className={cn("mx-1 h-8 rounded-md border bg-background px-2 text-center text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", checked ? (ok[k] ? "border-primary" : "border-destructive") : "border-input")} />;
        })}
      </p>
      <div className="mt-3 flex items-center gap-2">
        <button type="button" onClick={() => { setChecked(true); onCheck?.(ok.every(Boolean)); }} className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Check</button>
        <button type="button" onClick={() => { setVals(answers.map(() => "")); setChecked(false); }} className="h-10 rounded-md border border-border px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Reset</button>
        {checked && <span role="status" className="text-sm text-foreground">{ok.every(Boolean) ? "All correct" : `${ok.filter(Boolean).length} of ${ok.length} correct`}</span>}
      </div>
    </div>
  );
});
FillBlankSentence.displayName = "FillBlankSentence";

export { FillBlankSentence };
