"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";
import { CheckIcon } from "./trust-icons";

export interface SurveyOption { id: string; label: string }
export interface SurveyQuestionProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  question: string;
  options: SurveyOption[];
  /** Allow more than one answer. */
  multiple?: boolean;
  /** Most answers when multiple. */
  maxChoices?: number;
  /** Controlled selected ids. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (ids: string[]) => void;
}

/** One survey question as rounded rows. Single choice behaves as radios, multiple choice as checkboxes with an optional cap. A hint line says which. */
const SurveyQuestion = React.forwardRef<HTMLElement, SurveyQuestionProps>(({ question, options, multiple, maxChoices, value, defaultValue = [], onValueChange, className, ...props }, ref) => {
  const [sel, setSel] = useControllable<string[]>(value, defaultValue, onValueChange);
  const id = React.useId();
  const full = !!multiple && maxChoices !== undefined && sel.length >= maxChoices;
  const pick = (o: string) => { if (!multiple) return setSel([o]); setSel(sel.includes(o) ? sel.filter((x) => x !== o) : full ? sel : [...sel, o]); };
  const hint = multiple ? (maxChoices ? "Choose up to " + maxChoices : "Select all that apply") : "Choose one";
  return (
    <section ref={ref} className={cn("w-[30rem] max-w-full rounded-2xl border border-border bg-card p-4", className)} {...props}>
      <h3 id={id} className="m-0 text-base font-semibold text-foreground">{question}</h3>
      <p className="m-0 mt-0.5 text-xs text-muted-foreground">{hint}</p>
      <div role={multiple ? "group" : "radiogroup"} aria-labelledby={id} className="mt-3 flex flex-col gap-2">
        {options.map((o) => {
          const on = sel.includes(o.id);
          const lock = !on && full;
          return (
            <button key={o.id} type="button" role={multiple ? "checkbox" : "radio"} aria-checked={on} aria-disabled={lock || undefined} onClick={() => !lock && pick(o.id)} className={cn("flex min-h-11 w-full items-center gap-3 rounded-full border px-4 py-2 text-left text-sm transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-transparent bg-primary text-primary-foreground" : "border-border text-foreground [@media(hover:hover)]:hover:bg-muted", lock && "opacity-50")}>
              <span aria-hidden className={cn("inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border", on ? "border-primary-foreground" : "border-muted-foreground/50")}>{on && <CheckIcon className="h-3 w-3" />}</span>
              <span className="min-w-0">{o.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
});
SurveyQuestion.displayName = "SurveyQuestion";
export { SurveyQuestion };
