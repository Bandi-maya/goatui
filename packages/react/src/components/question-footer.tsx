"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface QuestionFooterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  required?: boolean;
  defaultRequired?: boolean;
  onRequiredChange?: (required: boolean) => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
  requiredLabel?: string;
}

const icon = "rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** Footer for a question card: a Required switch with Duplicate and Delete buttons on the right. */
const QuestionFooter = React.forwardRef<HTMLDivElement, QuestionFooterProps>(
  ({ required, defaultRequired = false, onRequiredChange, onDuplicate, onDelete, requiredLabel = "Required", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultRequired);
    const on = required ?? inner;
    return (
      <div ref={ref} className={cn("flex flex-wrap items-center gap-2", className)} {...props}>
        <button type="button" role="switch" aria-checked={on} aria-label={requiredLabel} onClick={() => { setInner(!on); onRequiredChange?.(!on); }} className={cn("relative h-5 w-9 shrink-0 rounded-full border border-border transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "bg-primary" : "bg-muted")}>
          <span aria-hidden className={cn("absolute top-0.5 size-3.5 rounded-full bg-card shadow transition-all motion-reduce:transition-none", on ? "left-[18px]" : "left-0.5")} />
        </button>
        <span className="text-sm">{requiredLabel}</span>
        <span className="ml-auto flex gap-1">
          {onDuplicate ? <button type="button" onClick={onDuplicate} className={icon}>Duplicate</button> : null}
          {onDelete ? <button type="button" onClick={onDelete} className={cn(icon, "hover:text-destructive")}>Delete</button> : null}
        </span>
      </div>
    );
  }
);
QuestionFooter.displayName = "QuestionFooter";
export { QuestionFooter };
