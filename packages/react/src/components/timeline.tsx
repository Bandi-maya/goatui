import * as React from "react";
import { cn } from "../lib/utils";

export interface TimelineItem {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  time?: React.ReactNode;
  status?: "done" | "current" | "upcoming";
  icon?: React.ReactNode;
}

export interface TimelineProps extends Omit<React.OlHTMLAttributes<HTMLOListElement>, "children"> {
  items: readonly TimelineItem[];
}

/** Vertical event list joined by a rail. The current item is marked aria-current="step". */
const Timeline = React.forwardRef<HTMLOListElement, TimelineProps>(({ items, className, ...props }, ref) => (
  <ol ref={ref} className={cn("relative space-y-5", className)} {...props}>
    {items.map((it, i) => {
      const status = it.status ?? "done";
      return (
        <li key={it.id} aria-current={status === "current" ? "step" : undefined} className="relative flex gap-3 text-sm">
          {i < items.length - 1 && <span aria-hidden className="absolute left-[11px] top-6 h-[calc(100%-0.25rem)] w-px bg-border" />}
          <span
            data-status={status}
            className={cn(
              "z-10 mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border-2 text-[10px]",
              status === "done" && "border-primary bg-primary text-primary-foreground",
              status === "current" && "border-primary bg-background text-primary",
              status === "upcoming" && "border-border bg-background text-muted-foreground"
            )}
          >
            {it.icon}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className={cn("font-medium", status === "upcoming" && "text-muted-foreground")}>{it.title}</p>
              {it.time && <span className="shrink-0 text-xs text-muted-foreground">{it.time}</span>}
            </div>
            {it.description && <p className="mt-0.5 text-xs text-muted-foreground">{it.description}</p>}
          </div>
        </li>
      );
    })}
  </ol>
));
Timeline.displayName = "Timeline";

export { Timeline };
