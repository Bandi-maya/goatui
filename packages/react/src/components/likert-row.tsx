"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface LikertRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** The statement to rate. */
  statement: string;
  /** Option labels, left to right. */
  options?: string[];
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (index: number) => void;
  /** Show option labels under each radio. Turn off when a header row shows them once. */
  showLabels?: boolean;
  name?: string;
}

const DEFAULT = ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"];

/** One row of a Likert matrix: the statement, then a radio per option. Native radios give arrow-key and screen reader behaviour. */
const LikertRow = React.forwardRef<HTMLDivElement, LikertRowProps>(
  ({ statement, options = DEFAULT, value, defaultValue = null, onValueChange, showLabels = true, name, className, ...props }, ref) => {
    const uid = React.useId();
    const [inner, setInner] = React.useState<number | null>(defaultValue);
    const cur = value !== undefined ? value : inner;
    return (
      <div ref={ref} role="radiogroup" aria-label={statement} className={cn("grid items-center gap-2 border-b border-border py-2 sm:grid-cols-[minmax(0,1fr)_auto]", className)} {...props}>
        <p className="text-sm">{statement}</p>
        <div className="flex justify-between gap-1 sm:gap-3">
          {options.map((o, i) => (
            <label key={o} className="flex w-14 cursor-pointer flex-col items-center gap-1 text-center text-[11px] leading-tight text-muted-foreground sm:w-16">
              <input type="radio" name={name ?? uid} checked={cur === i} onChange={() => { setInner(i); onValueChange?.(i); }} aria-label={o} className="size-4 accent-[hsl(var(--goat-primary))]" />
              {showLabels ? <span aria-hidden>{o}</span> : null}
            </label>
          ))}
        </div>
      </div>
    );
  }
);
LikertRow.displayName = "LikertRow";
export { LikertRow };
