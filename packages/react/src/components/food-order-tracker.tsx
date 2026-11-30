import * as React from "react";
import { cn } from "../lib/utils";

export type FoodOrderStage = "placed" | "confirmed" | "preparing" | "on-the-way" | "delivered";

const STAGES: { id: FoodOrderStage; label: string }[] = [
  { id: "placed", label: "Order placed" },
  { id: "confirmed", label: "Confirmed" },
  { id: "preparing", label: "Preparing" },
  { id: "on-the-way", label: "On the way" },
  { id: "delivered", label: "Delivered" },
];

export interface FoodOrderTrackerProps extends React.HTMLAttributes<HTMLOListElement> {
  stage: FoodOrderStage;
  /** Pickup orders skip "On the way". */
  pickup?: boolean;
  /** Text under the current stage, e.g. "Arriving in 12 min". */
  detail?: string;
  /** Shows the order as cancelled instead of progressing. */
  cancelled?: boolean;
}

/** Order progress for food delivery or pickup. The current stage is aria-current and every stage is named in text. */
const FoodOrderTracker = React.forwardRef<HTMLOListElement, FoodOrderTrackerProps>(({ stage, pickup = false, detail, cancelled = false, className, ...props }, ref) => {
  const list = pickup ? STAGES.filter((s) => s.id !== "on-the-way").map((s) => (s.id === "delivered" ? { ...s, label: "Ready for pickup" } : s)) : STAGES;
  const idx = Math.max(0, list.findIndex((s) => s.id === stage));
  if (cancelled) return <p role="status" className={cn("rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive", className)}>Order cancelled</p>;
  return (
    <ol ref={ref} aria-label="Order progress" className={cn("space-y-0", className)} {...props}>
      {list.map((s, i) => {
        const state = i < idx ? "done" : i === idx ? "current" : "todo";
        return (
          <li key={s.id} aria-current={state === "current" ? "step" : undefined} data-state={state} className="relative flex gap-3 pb-5 last:pb-0">
            {i < list.length - 1 && <span aria-hidden className={cn("absolute left-[11px] top-6 h-[calc(100%-1.5rem)] w-0.5", i < idx ? "bg-primary" : "bg-border")} />}
            <span aria-hidden className={cn("relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border-2 text-[11px]", state === "todo" ? "border-border bg-background" : "border-primary bg-primary text-primary-foreground", state === "current" && "ring-4 ring-primary/20")}>{state === "done" ? "✓" : ""}</span>
            <div>
              <p className={cn("text-sm", state === "todo" ? "text-muted-foreground" : "font-medium")}>{s.label}<span className="sr-only">{state === "done" ? " (complete)" : state === "current" ? " (current)" : ""}</span></p>
              {state === "current" && detail && <p className="text-xs text-muted-foreground">{detail}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
});
FoodOrderTracker.displayName = "FoodOrderTracker";

export { FoodOrderTracker };
