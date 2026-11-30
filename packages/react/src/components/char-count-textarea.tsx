"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CharCountTextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "value" | "defaultValue" | "onChange" | "maxLength"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Character limit. Typing past it is allowed, but the counter turns red and the field is marked invalid. */
  limit?: number;
}

/** Textarea with a live counter. Over the limit it flags the field instead of cutting the text. */
const CharCountTextarea = React.forwardRef<HTMLTextAreaElement, CharCountTextareaProps>(({ value, defaultValue = "", onValueChange, limit = 280, rows = 4, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const v = value ?? inner;
  const left = limit - v.length;
  const over = left < 0;
  const id = React.useId();
  return (
    <div className={cn("w-full max-w-md", className)}>
      <textarea
        ref={ref}
        rows={rows}
        aria-invalid={over || undefined}
        aria-describedby={id}
        value={v}
        onChange={(e) => {
          if (value === undefined) setInner(e.target.value);
          onValueChange?.(e.target.value);
        }}
        className={cn("w-full resize-y rounded-xl border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", over ? "border-destructive" : "border-input")}
        {...props}
      />
      <p id={id} aria-live="polite" className={cn("mt-1 text-right text-xs tabular-nums", over ? "text-destructive" : left <= 20 ? "text-warning" : "text-muted-foreground")}>
        {over ? `${-left} over the limit` : `${left} left`}
      </p>
    </div>
  );
});
CharCountTextarea.displayName = "CharCountTextarea";
export { CharCountTextarea };
