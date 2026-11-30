"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface PostComposerProps extends Omit<LoaderBaseProps, "children" | "onChange" | "onSubmit"> {
  value: string;
  onValueChange: (next: string) => void;
  /** Character budget. */
  maxLength?: number;
  /** Remaining count at which the counter turns to a warning. */
  warnAt?: number;
  onSubmit?: (value: string) => void;
  submitLabel?: string;
  placeholder?: string;
}

/** Post textarea with a live remaining-character count. Over budget disables submit. */
export const PostComposer = React.forwardRef<HTMLDivElement, PostComposerProps>(({ value, onValueChange, maxLength = 280, warnAt = 20, onSubmit, submitLabel = "Post", placeholder = "What do you want to share?", className, label, ...props }, ref) => {
  const id = React.useId();
  const left = maxLength - value.length;
  const over = left < 0;
  const empty = value.trim().length === 0;
  return (
    <div ref={ref} className={cn("box-border grid w-full max-w-lg gap-2 rounded-xl border border-border bg-card p-3", className)} {...props}>
      <label htmlFor={id} className="sr-only">{label ?? "Post text"}</label>
      <textarea id={id} value={value} rows={4} placeholder={placeholder} aria-invalid={over || undefined} aria-describedby={`${id}-c`} onChange={(e) => onValueChange(e.target.value)} className="box-border w-full resize-none appearance-none rounded-lg border-0 bg-transparent p-1 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none" />
      <div className="flex items-center justify-between gap-3">
        <span id={`${id}-c`} role={over ? "alert" : undefined} className={cn("text-xs tabular-nums", over ? "font-semibold text-destructive" : left <= warnAt ? "text-foreground" : "text-muted-foreground")}>{over ? `${-left} over` : `${left} left`}</span>
        <button type="button" disabled={over || empty} onClick={() => onSubmit?.(value)} className="h-8 appearance-none rounded-lg border-0 bg-primary px-4 text-xs font-semibold text-primary-foreground transition-transform active:scale-95 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 motion-reduce:active:scale-100">{submitLabel}</button>
      </div>
    </div>
  );
});
PostComposer.displayName = "PostComposer";
