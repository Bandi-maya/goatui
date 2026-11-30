"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Label } from "./label";

export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Label text rendered above the control. */
  label?: string;
  /** id of the control the label points to. */
  htmlFor?: string;
  /** Helper text below the control. Hidden while error is set. */
  description?: string;
  /** Error message; replaces the description and marks the field invalid. */
  error?: string;
  /** Show a required marker on the label. */
  required?: boolean;
}

const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  ({ className, label, htmlFor, description, error, required = false, children, ...props }, ref) => (
    <div ref={ref} className={cn("grid gap-1.5", className)} data-invalid={error ? true : undefined} {...props}>
      {label ? (
        <Label htmlFor={htmlFor}>
          {label}
          {required ? (
            <span aria-hidden="true" className="ml-0.5 text-destructive">
              *
            </span>
          ) : null}
        </Label>
      ) : null}
      {children}
      {error ? (
        <p role="alert" className="text-[11px] font-semibold text-destructive">
          {error}
        </p>
      ) : description ? (
        <p className="text-[11px] text-muted-foreground">{description}</p>
      ) : null}
    </div>
  )
);
Field.displayName = "Field";

export { Field };
