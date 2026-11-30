import * as React from "react";
import { cn } from "../lib/utils";

export interface CountBadgeProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  count: number;
  /** Counts above this show as `max+`. */
  max?: number;
  /** Render when count is 0. */
  showZero?: boolean;
  /** Render as a plain dot with no number. */
  dot?: boolean;
  tone?: "primary" | "destructive" | "muted";
}

const tones = { primary: "bg-primary text-primary-foreground", destructive: "bg-destructive text-destructive-foreground", muted: "bg-muted text-muted-foreground" } as const;

/** Notification count. Wrap it with `relative` and position it with className to overlay an icon. */
const CountBadge = React.forwardRef<HTMLSpanElement, CountBadgeProps>(({ count, max = 99, showZero = false, dot = false, tone = "destructive", className, ...props }, ref) => {
  if (count <= 0 && !showZero) return null;
  const label = count > max ? `${max}+` : String(count);
  return (
    <span
      ref={ref}
      aria-label={`${count} notification${count === 1 ? "" : "s"}`}
      className={cn("inline-flex items-center justify-center rounded-full text-[10px] font-semibold tabular-nums", dot ? "size-2" : "h-4 min-w-4 px-1", tones[tone], className)}
      {...props}
    >
      {!dot && label}
    </span>
  );
});
CountBadge.displayName = "CountBadge";

export { CountBadge };
