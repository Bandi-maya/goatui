"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StAlert } from "./states-shared";

export interface FormErrorItem {
  /** Field key; also used for the anchor target #field-<field>. */
  field: string;
  label?: string;
  message: string;
}

export interface FormErrorSummaryProps extends React.HTMLAttributes<HTMLDivElement> {
  errors?: FormErrorItem[];
  title?: string;
  /** Called with the field key when an error row is clicked. */
  onErrorClick?: (field: string) => void;
}

const FormErrorSummary = React.forwardRef<HTMLDivElement, FormErrorSummaryProps>(
  ({ errors = [], title, onErrorClick, className, ...props }, ref) => {
    if (errors.length === 0) return null;
    const heading = title ?? `${errors.length} ${errors.length === 1 ? "error" : "errors"} in this form`;
    return (
      <div
        ref={ref}
        role="alert"
        aria-label={heading}
        className={cn("rounded-lg border border-destructive/40 bg-destructive/5 p-4", className)}
        {...props}
      >
        <div className="flex items-center gap-2">
          <span className="text-destructive"><StAlert /></span>
          <h3 className="text-sm font-semibold text-foreground">{heading}</h3>
        </div>
        <ul className="mt-2 flex flex-col gap-1">
          {errors.map((e) => (
            <li key={e.field}>
              <button
                type="button"
                onClick={() => onErrorClick?.(e.field)}
                className="text-left text-xs text-destructive underline decoration-dotted underline-offset-2 hover:opacity-80"
              >
                {e.label ? `${e.label}: ` : ""}{e.message}
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  },
);
FormErrorSummary.displayName = "FormErrorSummary";
export { FormErrorSummary };
