"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface TypingAnswerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "onSubmit"> {
  prompt?: string;
  placeholder?: string;
  hint?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
}

/** Typing answer input with hint: type the translation, reveal a hint, check. */
export const TypingAnswerRow = React.forwardRef<HTMLDivElement, TypingAnswerRowProps>(function TypingAnswerRow(
  { className, prompt = "Translate: the cat", placeholder = "Type in Spanish", hint = "Starts with 'el'", value, defaultValue = "", onChange, onSubmit, ...props }, ref
) {
  const [text, setText] = useControllable<string | undefined>(value, defaultValue, (v) => v !== undefined && onChange?.(v));
  const [showHint, setShowHint] = React.useState(false);
  const current = text ?? "";
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="break-words text-sm font-medium text-foreground">{prompt}</p>
      <form
        className="mt-2 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit?.(current);
        }}
      >
        <input
          type="text"
          value={current}
          onChange={(e) => setText(e.target.value)}
          placeholder={placeholder}
          aria-label={prompt}
          className={cn("min-w-0 flex-1 rounded-md border border-input bg-background px-2.5 py-1.5 text-sm text-foreground placeholder:text-muted-foreground", FOCUS_RING)}
        />
        <button type="submit" className={cn("shrink-0 rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary/90", FOCUS_RING)}>
          Check
        </button>
      </form>
      <button
        type="button"
        onClick={() => setShowHint(!showHint)}
        aria-expanded={showHint}
        className={cn("mt-1.5 bg-transparent text-xs font-medium text-primary", FOCUS_RING)}
      >
        {showHint ? hint : "Show hint"}
      </button>
    </div>
  );
});
