import * as React from "react";
import { cn } from "../lib/utils";
import { formatMinutes } from "./food-utils";

export interface RecipeMetaProps extends React.HTMLAttributes<HTMLDListElement> {
  prepMinutes?: number;
  cookMinutes?: number;
  servings?: number;
  difficulty?: "easy" | "medium" | "hard";
}

/** Prep time, cook time, total, servings and difficulty as a compact definition list. Omitted values are skipped. */
const RecipeMeta = React.forwardRef<HTMLDListElement, RecipeMetaProps>(({ prepMinutes, cookMinutes, servings, difficulty, className, ...props }, ref) => {
  const total = (prepMinutes ?? 0) + (cookMinutes ?? 0);
  const items: [string, string][] = [];
  if (prepMinutes !== undefined) items.push(["Prep", formatMinutes(prepMinutes)]);
  if (cookMinutes !== undefined) items.push(["Cook", formatMinutes(cookMinutes)]);
  if (prepMinutes !== undefined && cookMinutes !== undefined) items.push(["Total", formatMinutes(total)]);
  if (servings !== undefined) items.push(["Serves", String(servings)]);
  if (difficulty) items.push(["Level", difficulty[0].toUpperCase() + difficulty.slice(1)]);
  return (
    <dl ref={ref} className={cn("flex flex-wrap gap-x-5 gap-y-2", className)} {...props}>
      {items.map(([k, v]) => (
        <div key={k}>
          <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">{k}</dt>
          <dd className="text-sm font-medium tabular-nums">{v}</dd>
        </div>
      ))}
    </dl>
  );
});
RecipeMeta.displayName = "RecipeMeta";

export { RecipeMeta };
