import * as React from "react";
import { cn } from "../lib/utils";

export interface DescriptionItem {
  term: React.ReactNode;
  detail: React.ReactNode;
}

export interface DescriptionListProps extends Omit<React.HTMLAttributes<HTMLDListElement>, "children"> {
  items: readonly DescriptionItem[];
  layout?: "stacked" | "inline";
  bordered?: boolean;
}

/** Term and detail pairs in a semantic dl. */
const DescriptionList = React.forwardRef<HTMLDListElement, DescriptionListProps>(
  ({ items, layout = "inline", bordered = true, className, ...props }, ref) => (
    <dl ref={ref} className={cn("text-sm", bordered && "divide-y divide-border", className)} {...props}>
      {items.map((it, i) => (
        <div key={i} className={cn("py-2.5", layout === "inline" ? "grid grid-cols-3 gap-3" : "space-y-0.5")}>
          <dt className="text-xs text-muted-foreground">{it.term}</dt>
          <dd className={cn("text-foreground", layout === "inline" && "col-span-2")}>{it.detail}</dd>
        </div>
      ))}
    </dl>
  )
);
DescriptionList.displayName = "DescriptionList";

export { DescriptionList };
