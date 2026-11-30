"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface OtpInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Number of digits. */
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Called once all digits are filled. */
  onComplete?: (value: string) => void;
  hasError?: boolean;
  disabled?: boolean;
  /** Accessible name prefix for each box. */
  label?: string;
}

/** One box per digit. Typing advances, Backspace goes back, and pasting a full code fills every box. */
const OtpInput = React.forwardRef<HTMLDivElement, OtpInputProps>(
  ({ length = 6, value, defaultValue = "", onValueChange, onComplete, hasError, disabled, label = "Digit", className, ...props }, ref) => {
    const [v, setV] = useControllable(value, defaultValue, onValueChange);
    const boxes = React.useRef<(HTMLInputElement | null)[]>([]);
    const digits = Array.from({ length }, (_, i) => v[i] ?? "");
    const commit = (next: string) => {
      const clean = next.replace(/\D/g, "").slice(0, length);
      setV(clean);
      if (clean.length === length) onComplete?.(clean);
      return clean;
    };
    return (
      <div ref={ref} role="group" className={cn("inline-flex gap-2", className)} {...props}>
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              boxes.current[i] = el;
            }}
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            aria-label={`${label} ${i + 1} of ${length}`}
            aria-invalid={hasError || undefined}
            disabled={disabled}
            value={d}
            maxLength={length}
            onFocus={(e) => e.target.select()}
            onChange={(e) => {
              const typed = e.target.value.replace(/\D/g, "");
              if (!typed) return commit(v.slice(0, i) + v.slice(i + 1));
              const next = commit(v.slice(0, i) + typed + v.slice(i + 1));
              boxes.current[Math.min(i + typed.length, length - 1, next.length)]?.focus();
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !d && i > 0) {
                commit(v.slice(0, i - 1) + v.slice(i));
                boxes.current[i - 1]?.focus();
              }
              if (e.key === "ArrowLeft" && i > 0) boxes.current[i - 1]?.focus();
              if (e.key === "ArrowRight" && i < length - 1) boxes.current[i + 1]?.focus();
            }}
            className={cn(
              "h-12 w-10 rounded-xl border bg-background text-center text-lg font-semibold tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50",
              hasError ? "border-destructive" : "border-input"
            )}
          />
        ))}
      </div>
    );
  }
);
OtpInput.displayName = "OtpInput";
export { OtpInput };
