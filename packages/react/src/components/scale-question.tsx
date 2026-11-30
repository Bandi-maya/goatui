"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface ScaleQuestionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** "rating" is 1 to 5. "nps" is 0 to 10 and names the group Promoter, Passive or Detractor. */
  kind?: "rating" | "nps";
  min?: number;
  max?: number;
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number) => void;
  lowLabel?: string;
  highLabel?: string;
  label?: string;
}

/** Number scale for a survey answer. Buttons form a radio group with arrow keys. Colour never carries meaning: NPS shows its group as text. */
const ScaleQuestion = React.forwardRef<HTMLDivElement, ScaleQuestionProps>(
  ({ kind = "rating", min, max, value, defaultValue = null, onValueChange, lowLabel, highLabel, label = "Rating", className, ...props }, ref) => {
    const lo = min ?? (kind === "nps" ? 0 : 1);
    const hi = max ?? (kind === "nps" ? 10 : 5);
    const [inner, setInner] = React.useState<number | null>(defaultValue);
    const cur = value !== undefined ? value : inner;
    const root = React.useRef<HTMLDivElement | null>(null);
    const nums = Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
    const pick = (n: number) => { setInner(n); onValueChange?.(n); };
    const key = (e: React.KeyboardEvent, n: number) => {
      const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const t = Math.min(hi, Math.max(lo, n + d));
      pick(t);
      requestAnimationFrame(() => root.current?.querySelector<HTMLButtonElement>(`[data-n="${t}"]`)?.focus());
    };
    const group = kind === "nps" && cur !== null ? (cur >= 9 ? "Promoter" : cur >= 7 ? "Passive" : "Detractor") : null;
    return (
      <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} className={cn("grid gap-1.5", className)} {...props}>
        <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1.5">
          {nums.map((n) => (
            <button key={n} type="button" role="radio" data-n={n} aria-checked={cur === n} tabIndex={cur === n || (cur === null && n === lo) ? 0 : -1} onClick={() => pick(n)} onKeyDown={(e) => key(e, n)}
              className={cn("grid size-10 place-items-center rounded-md border text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", cur === n ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-muted")}>{n}</button>
          ))}
        </div>
        {lowLabel || highLabel ? <div className="flex justify-between text-xs text-muted-foreground"><span>{lowLabel}</span><span>{highLabel}</span></div> : null}
        {group ? <p role="status" className="text-xs text-muted-foreground">{group}</p> : null}
      </div>
    );
  }
);
ScaleQuestion.displayName = "ScaleQuestion";
export { ScaleQuestion };
