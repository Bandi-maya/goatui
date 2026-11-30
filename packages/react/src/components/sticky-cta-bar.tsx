import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";

export interface StickyCtaBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Small line on the left, for example "Total". */
  label?: string;
  /** Main value on the left, for example a price. */
  value: React.ReactNode;
  ctaLabel: string;
  onCtaClick?: () => void;
  disabled?: boolean;
  position?: "sticky" | "fixed" | "absolute";
}

/** Bottom bar with a summary on the left and one primary button, for checkout and booking screens. */
const StickyCtaBar = React.forwardRef<HTMLDivElement, StickyCtaBarProps>(
  ({ label, value, ctaLabel, onCtaClick, disabled, position = "sticky", className, ...props }, ref) => (
    <div ref={ref} className={cn(position, "inset-x-0 bottom-0 z-30 flex items-center gap-4 border-t border-border bg-background px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3", className)} {...props}>
      <div className="min-w-0 flex-1">
        {label ? <p className="text-xs text-muted-foreground">{label}</p> : null}
        <p className="truncate text-lg font-bold tabular-nums">{value}</p>
      </div>
      <Button disabled={disabled} onClick={onCtaClick}>{ctaLabel}</Button>
    </div>
  )
);
StickyCtaBar.displayName = "StickyCtaBar";
export { StickyCtaBar };
