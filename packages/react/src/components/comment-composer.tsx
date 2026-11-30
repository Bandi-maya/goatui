"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { type LoaderBaseProps } from "../lib/loader-utils";

export interface CommentComposerProps extends Omit<LoaderBaseProps, "children" | "onToggle" | "onChange" | "onSubmit"> {
  /** Comment text. */
  value: string;
  /** Called with the next text. */
  onValueChange: (next: string) => void;
  /** Called with the trimmed text on submit. */
  onSubmit?: (text: string) => void;
  /** Placeholder. */
  placeholder?: string;
  /** Maximum characters. */
  maxLength?: number;
  /** Submit button label. */
  submitLabel?: string;
  /** Disable the field and button. */
  disabled?: boolean;
}

/** Comment box that grows with its text. Ctrl or Cmd with Enter submits. */
export const CommentComposer = React.forwardRef<HTMLDivElement, CommentComposerProps>(
  ({ value, onValueChange, onSubmit, placeholder = "Add a comment", maxLength = 500, submitLabel = "Comment", disabled, className, ...props }, ref) => {
    const ta = React.useRef<HTMLTextAreaElement>(null);
    React.useLayoutEffect(() => {
      const el = ta.current;
      if (!el) return;
      el.style.height = "auto";
      el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
    }, [value]);
    const text = value.trim();
    const over = value.length > maxLength;
    const can = !disabled && text.length > 0 && !over;
    const submit = () => can && onSubmit?.(text);
    return (
      <div ref={ref} className={cn("box-border w-full max-w-[min(28rem,100%)] rounded-xl border border-border bg-card p-3 focus-within:ring-2 focus-within:ring-ring", className)} {...props}>
        <textarea
          ref={ta}
          rows={2}
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          aria-label={placeholder}
          onChange={(e) => onValueChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); submit(); }
          }}
          className="box-border block w-full resize-none appearance-none border-0 bg-transparent p-0 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-50"
        />
        <div className="mt-2 flex items-center justify-between">
          <span className={cn("text-xs tabular-nums", over ? "font-semibold text-destructive" : "text-muted-foreground")} aria-live="polite">
            {value.length}/{maxLength}
          </span>
          <button
            type="button"
            disabled={!can}
            onClick={submit}
            className="h-8 appearance-none rounded-lg border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground outline-none transition-[background-color,opacity,transform] active:scale-95 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 motion-reduce:active:scale-100"
          >
            {submitLabel}
          </button>
        </div>
      </div>
    );
  }
);
CommentComposer.displayName = "CommentComposer";
