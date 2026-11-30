"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface VerificationCodeInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onComplete"> {
  length?: number;
  onChange?: (code: string) => void;
  onComplete?: (code: string) => void;
  label?: string;
  hint?: string;
  error?: string | null;
}

const VerificationCodeInput = React.forwardRef<HTMLDivElement, VerificationCodeInputProps>(
  ({ className, length = 6, onChange, onComplete, label = "Verification code", hint = "Sent to your phone", error = null, ...props }, ref) => {
    const [digits, setDigits] = React.useState<string[]>(Array(length).fill(""));
    const refs = React.useRef<(HTMLInputElement | null)[]>([]);
    const id = React.useId();

    const emit = (next: string[]) => {
      setDigits(next);
      const code = next.join("");
      onChange?.(code);
      if (next.every((d) => d !== "")) onComplete?.(code);
    };
    const setDigit = (i: number, v: string) => {
      const d = v.replace(/\D/g, "").slice(-1);
      const next = [...digits];
      next[i] = d;
      emit(next);
      if (d && i < length - 1) refs.current[i + 1]?.focus();
    };
    const onKey = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace" && !digits[i] && i > 0) {
        refs.current[i - 1]?.focus();
        const next = [...digits];
        next[i - 1] = "";
        emit(next);
      } else if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
      else if (e.key === "ArrowRight" && i < length - 1) refs.current[i + 1]?.focus();
    };
    const onPaste = (e: React.ClipboardEvent) => {
      const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
      if (!text) return;
      e.preventDefault();
      const next = Array(length).fill("");
      text.split("").forEach((d, i) => (next[i] = d));
      emit(next);
      refs.current[Math.min(text.length, length - 1)]?.focus();
    };

    return (
      <div
        ref={ref}
        className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 text-center shadow-sm sm:p-4", className)}
        {...props}
      >
        <span id={`${id}-label`} className="text-sm font-bold tracking-tight text-foreground">
          {label}
        </span>
        <div className="mt-3 flex justify-center gap-2" role="group" aria-labelledby={`${id}-label`} onPaste={onPaste}>
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => { refs.current[i] = el; }}
              value={d}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => onKey(i, e)}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              maxLength={1}
              aria-label={`Digit ${i + 1} of ${length}`}
              aria-invalid={!!error}
              className={cn(
                "h-12 w-10 rounded-md border bg-background text-center text-lg font-bold tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                error ? "border-destructive" : "border-border",
                d && "border-primary"
              )}
            />
          ))}
        </div>
        <p className={cn("mt-2 text-[11px]", error ? "text-destructive" : "text-muted-foreground")} role={error ? "alert" : undefined}>
          {error ?? hint}
        </p>
      </div>
    );
  }
);
VerificationCodeInput.displayName = "VerificationCodeInput";

export { VerificationCodeInput };
