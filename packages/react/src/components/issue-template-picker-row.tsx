"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Pick the shape before you write a word. */
export interface IssueTemplatePickerRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  templates?: string[];
  initialTemplate?: string;
  onChange?: (template: string) => void;
}

export const IssueTemplatePickerRow = React.forwardRef<HTMLDivElement, IssueTemplatePickerRowProps>(
  function IssueTemplatePickerRow(
    {
      className,
      templates = ["Essay", "Links", "Roundup"],
      initialTemplate = "Essay",
      onChange,
      ...props
    },
    ref
  ) {
    const [picked, setPicked] = React.useState(initialTemplate);

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <p className="text-sm font-medium text-foreground">Issue layout</p>
        <div className="mt-3 flex gap-1.5">
          {templates.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={picked === t}
              onClick={() => {
                setPicked(t);
                onChange?.(t);
              }}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.97] motion-reduce:transition-none",
                picked === t
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-transparent text-foreground hover:bg-muted"
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <p role="status" aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {picked === "Essay"
            ? "One idea, start to finish. Best for depth."
            : picked === "Links"
              ? "Short takes with links. Fastest to write."
              : "The week's best of everything. Readers skim it happily."}
        </p>
      </div>
    );
  }
);

export default IssueTemplatePickerRow;
