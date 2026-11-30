"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export type PasswordStrength = 0 | 1 | 2 | 3 | 4;

/** Scores a password from 0 to 4 by length and character variety. */
export function scorePassword(pw: string): PasswordStrength {
  if (!pw) return 0;
  let s = 0;
  if (pw.length >= 8) s++;
  if (pw.length >= 12) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
  return Math.min(4, Math.max(pw.length < 8 ? 1 : s, 1)) as PasswordStrength;
}

const LABELS = ["", "Weak", "Fair", "Good", "Strong"] as const;

export interface PasswordInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "defaultValue" | "onChange"> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Show the strength meter under the field. */
  showStrength?: boolean;
  hasError?: boolean;
}

/** Password field with a show/hide toggle and an optional strength meter. */
const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ value, defaultValue = "", onValueChange, showStrength = true, hasError, className, ...props }, ref) => {
    const [v, setV] = useControllable(value, defaultValue, onValueChange);
    const [show, setShow] = React.useState(false);
    const id = React.useId();
    const score = scorePassword(v);
    return (
      <div className={cn("w-full max-w-sm", className)}>
        <div className="relative">
          <input
            ref={ref}
            type={show ? "text" : "password"}
            autoComplete="new-password"
            aria-invalid={hasError || undefined}
            aria-describedby={showStrength ? id : undefined}
            value={v}
            onChange={(e) => setV(e.target.value)}
            className={cn("h-11 w-full rounded-xl border bg-background pl-3 pr-16 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", hasError ? "border-destructive" : "border-input")}
            {...props}
          />
          <button
            type="button"
            aria-pressed={show}
            onClick={() => setShow((s) => !s)}
            className="absolute right-1 top-1/2 min-h-9 -translate-y-1/2 rounded-lg px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {show ? "Hide" : "Show"}
          </button>
        </div>
        {showStrength && (
          <div id={id} className="mt-2" data-score={score}>
            <div aria-hidden className="grid grid-cols-4 gap-1">
              {[1, 2, 3, 4].map((n) => (
                <span key={n} className={cn("h-1.5 rounded-full transition-colors", n <= score ? (score <= 1 ? "bg-destructive" : score === 2 ? "bg-warning" : "bg-success") : "bg-muted")} />
              ))}
            </div>
            <p aria-live="polite" className="mt-1 text-xs text-muted-foreground">
              {v ? `Strength: ${LABELS[score]}` : "Use 8 or more characters"}
            </p>
          </div>
        )}
      </div>
    );
  }
);
PasswordInput.displayName = "PasswordInput";
export { PasswordInput };
