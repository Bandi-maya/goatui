import * as React from "react";
import { cn } from "../lib/utils";
import { scorePassword } from "./password-input";

export interface PasswordStrengthMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  password: string;
  /** Show the rule checklist under the bar. Default false. */
  showRules?: boolean;
  /** Label before the strength word. Default "Password strength". */
  label?: string;
}

const WORDS = ["Too short", "Weak", "Fair", "Good", "Strong"] as const;
const COLORS = ["bg-muted", "bg-destructive", "bg-warning", "bg-primary", "bg-success"] as const;
const RULES: [string, (p: string) => boolean][] = [
  ["At least 8 characters", (p) => p.length >= 8],
  ["Upper and lower case", (p) => /[a-z]/.test(p) && /[A-Z]/.test(p)],
  ["A number", (p) => /\d/.test(p)],
  ["A symbol", (p) => /[^A-Za-z0-9]/.test(p)],
];

/** Stand-alone strength bar for any password field, with an optional rule checklist. Uses the same scorePassword as PasswordInput. Nothing is shown for an empty password. */
export const PasswordStrengthMeter = React.forwardRef<HTMLDivElement, PasswordStrengthMeterProps>(({ password, showRules = false, label = "Password strength", className, ...props }, ref) => {
  if (!password) return null;
  const score = scorePassword(password);
  const word = WORDS[score];
  return (
    <div ref={ref} className={cn("space-y-2 text-xs", className)} {...props}>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={4} aria-valuenow={score} aria-valuetext={word} className="flex gap-1">
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className={cn("h-1.5 flex-1 rounded-full transition-colors motion-reduce:transition-none", i <= score ? COLORS[score] : "bg-muted")} />
        ))}
      </div>
      <p className="text-muted-foreground" aria-live="polite">{label}: <span className="font-medium text-foreground">{word}</span></p>
      {showRules && (
        <ul className="space-y-0.5">
          {RULES.map(([text, test]) => {
            const ok = test(password);
            return (
              <li key={text} className={ok ? "text-foreground" : "text-muted-foreground"}>
                <span aria-hidden="true">{ok ? "✓ " : "○ "}</span>
                {text}
                <span className="sr-only">{ok ? ", met" : ", not met"}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
});
PasswordStrengthMeter.displayName = "PasswordStrengthMeter";
