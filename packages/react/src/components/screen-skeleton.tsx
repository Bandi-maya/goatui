import * as React from "react";
import { cn } from "../lib/utils";

export interface ScreenSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Layout of the placeholder. */
  variant?: "list" | "card" | "profile" | "feed";
  /** Rows or cards to draw. */
  count?: number;
  /** Text announced to screen readers. */
  label?: string;
  /** Turn the pulse off. It is also off under reduced motion. */
  animated?: boolean;
}

/** Placeholder layouts for a screen that is still loading. Marked aria-busy with one status message. */
const ScreenSkeleton = React.forwardRef<HTMLDivElement, ScreenSkeletonProps>(({ variant = "list", count = 4, label = "Loading", animated = true, className, ...props }, ref) => {
  const bar = (w: string, h = "h-3") => <div className={cn("rounded bg-muted", h, w)} />;
  const pulse = animated ? "animate-pulse motion-reduce:animate-none" : "";
  const items = Array.from({ length: count }, (_, i) => i);
  return (
    <div ref={ref} aria-busy="true" data-variant={variant} className={cn("grid gap-4", pulse, className)} {...props}>
      <span role="status" className="sr-only">{label}</span>
      <div aria-hidden className="grid gap-4">
        {variant === "profile" ? (
          <div className="grid justify-items-center gap-3">
            <div className="size-20 rounded-full bg-muted" />
            {bar("w-40", "h-4")}
            {bar("w-56")}
          </div>
        ) : null}
        {items.map((i) =>
          variant === "card" ? (
            <div key={i} data-row className="grid gap-3 rounded-xl border border-border p-4">
              <div className="h-32 rounded-lg bg-muted" />
              {bar("w-2/3", "h-4")}
              {bar("w-full")}
            </div>
          ) : variant === "feed" ? (
            <div key={i} data-row className="grid gap-3">
              <div className="flex items-center gap-3"><div className="size-9 rounded-full bg-muted" />{bar("w-28")}</div>
              <div className="h-40 rounded-lg bg-muted" />
              {bar("w-3/4")}
            </div>
          ) : (
            <div key={i} data-row className="flex items-center gap-3">
              <div className="size-12 shrink-0 rounded-lg bg-muted" />
              <div className="grid flex-1 gap-2">{bar("w-1/2", "h-4")}{bar("w-4/5")}</div>
            </div>
          )
        )}
      </div>
    </div>
  );
});
ScreenSkeleton.displayName = "ScreenSkeleton";
export { ScreenSkeleton };
