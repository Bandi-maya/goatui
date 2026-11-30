"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FxAlert } from "./forms-extras-shared";

export interface FormFieldError {
  id: string; // field id to focus
  label: string;
  message: string;
}

export interface FormValidationSummaryProps extends React.HTMLAttributes<HTMLDivElement> {
  errors?: FormFieldError[];
  title?: string;
}

const FormValidationSummary = React.forwardRef<HTMLDivElement, FormValidationSummaryProps>(
  ({ className, errors = [], title = "There is a problem", ...props }, ref) => {
    if (errors.length === 0) return null;
    return (
      <div
        ref={ref}
        role="alert"
        className={cn("w-full max-w-full rounded-md border border-destructive/40 bg-destructive/10 p-3 sm:p-4", className)}
        {...props}
      >
        <div className="flex items-center gap-2">
          <FxAlert size={15} className="shrink-0 text-destructive" />
          <h3 className="text-sm font-bold tracking-tight text-foreground">{title}</h3>
        </div>
        <ul className="mt-2 space-y-1">
          {errors.map((err) => (
            <li key={err.id}>
              <a
                href={`#${err.id}`}
                onClick={(e) => {
                  const el = document.getElementById(err.id);
                  if (el) {
                    e.preventDefault();
                    el.focus();
                    el.scrollIntoView?.({ block: "center" });
                  }
                }}
                className="text-xs font-medium text-destructive underline-offset-2 hover:underline"
              >
                {err.label}: {err.message}
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
FormValidationSummary.displayName = "FormValidationSummary";

export { FormValidationSummary };
