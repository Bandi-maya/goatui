import * as React from "react";
import { cn } from "../lib/utils";
import { tone as toneColor, type GoatTone } from "../lib/gallery-utils";

export interface FunnelStep {
  label: string;
  value: number;
}

export interface FunnelStepsProps extends React.HTMLAttributes<HTMLOListElement> {
  steps: FunnelStep[];
  tone?: GoatTone;
  formatValue?: (n: number) => string;
  /** Show the share kept from the step before. */
  showConversion?: boolean;
}

/** Funnel as centred bars that narrow with each step. Shows the share of the first step and the step-to-step conversion. */
const FunnelSteps = React.forwardRef<HTMLOListElement, FunnelStepsProps>(
  ({ steps, tone = "primary", formatValue = (n) => n.toLocaleString("en-US"), showConversion = true, className, ...props }, ref) => {
    const first = steps[0]?.value || 1;
    return (
      <ol ref={ref} className={cn("grid gap-1.5", className)} {...props}>
        {steps.map((s, i) => {
          const share = Math.round((s.value / first) * 100);
          const conv = i > 0 && steps[i - 1].value ? Math.round((s.value / steps[i - 1].value) * 100) : null;
          return (
            <li key={s.label + i} data-step={i} aria-label={`${s.label}: ${formatValue(s.value)}, ${share}% of the first step${conv !== null ? `, ${conv}% of the step before` : ""}`} className="grid grid-cols-[6rem_1fr_auto] items-center gap-3 text-sm">
              <span className="truncate text-muted-foreground">{s.label}</span>
              <span className="flex justify-center">
                <span data-bar className="block h-8 rounded-sm" style={{ width: `${Math.max(2, share)}%`, background: toneColor(tone, 1 - i * (0.55 / Math.max(1, steps.length - 1))) }} />
              </span>
              <span className="min-w-20 text-right"><span className="font-medium text-foreground">{formatValue(s.value)}</span>{showConversion && conv !== null ? <span className="block text-xs text-muted-foreground">{conv}%</span> : null}</span>
            </li>
          );
        })}
      </ol>
    );
  }
);
FunnelSteps.displayName = "FunnelSteps";
export { FunnelSteps };
