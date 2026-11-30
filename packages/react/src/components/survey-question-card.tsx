"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface QuestionType {
  id: string;
  label: string;
}
export interface SurveyQuestionCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  /** Question number shown in the badge. */
  index: number;
  title: string;
  onTitleChange: (title: string) => void;
  type: string;
  onTypeChange: (type: string) => void;
  types?: QuestionType[];
  placeholder?: string;
  /** Body for the chosen type, for example options or a scale. */
  children?: React.ReactNode;
  /** Slot under the body, for example QuestionFooter. */
  footer?: React.ReactNode;
}

const DEFAULT_TYPES: QuestionType[] = [
  { id: "short", label: "Short answer" },
  { id: "long", label: "Long answer" },
  { id: "choice", label: "Multiple choice" },
  { id: "scale", label: "Rating scale" },
  { id: "date", label: "Date" },
];

/** Card for editing one survey question: a number badge, the question text, a type select, then a body and footer slot. */
const SurveyQuestionCard = React.forwardRef<HTMLDivElement, SurveyQuestionCardProps>(
  ({ index, title, onTitleChange, type, onTypeChange, types = DEFAULT_TYPES, placeholder = "Untitled question", children, footer, className, ...props }, ref) => (
    <div ref={ref} role="group" aria-label={`Question ${index}`} className={cn("grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3 rounded-lg border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <div className="flex flex-wrap items-start gap-3">
        <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">{index}</span>
        <input value={title} onChange={(e) => onTitleChange(e.target.value)} placeholder={placeholder} aria-label={`Question ${index} text`} className="h-9 min-w-40 flex-1 rounded-md border border-transparent bg-transparent px-2 text-sm font-medium hover:border-border focus-visible:border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <select value={type} onChange={(e) => onTypeChange(e.target.value)} aria-label={`Question ${index} type`} className="h-9 rounded-md border border-border bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {types.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
      </div>
      {children ? <div className="min-w-0 sm:pl-10">{children}</div> : null}
      {footer ? <div className="border-t border-border pt-3">{footer}</div> : null}
    </div>
  )
);
SurveyQuestionCard.displayName = "SurveyQuestionCard";
export { SurveyQuestionCard };
