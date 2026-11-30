"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CampCookMethod = "stove" | "fire" | "no-cook";

export interface CampMealPlanRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Day and meal text, for example Sat dinner. */
  slot: string;
  /** Dish name. */
  dish: string;
  /** How it is cooked. */
  method: CampCookMethod;
  /** Who cooks. */
  cook: string;
  /** Whether the campfire rule currently allows fires. A fire dish while this is false gets a warning. */
  firesAllowed?: boolean;
}

const M: Record<CampCookMethod, string> = { stove: "On the stove", fire: "Over the fire", "no-cook": "No cooking" };

/** A camp meal plan row. The slot, the dish, the cook and the method in words. A fire dish while fires are not allowed gets a warning frame and the line Fires are not allowed, use the stove. */
const CampMealPlanRow = React.forwardRef<HTMLDivElement, CampMealPlanRowProps>(({ slot, dish, method, cook, firesAllowed = true, className, ...props }, ref) => {
  const clash = method === "fire" && !firesAllowed;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", clash ? "border-warning" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{slot}</p><p className="rounded-md border-2 border-primary px-1.5 py-0.5 text-xs font-semibold text-foreground">{M[method]}</p></div>
      <p className="mt-1 break-words text-sm font-semibold text-foreground">{dish}</p>
      <p className="text-xs text-muted-foreground">Cook: {cook}</p>
      {clash && <p role="status" className="mt-1 text-xs font-semibold text-foreground">Fires are not allowed, use the stove</p>}
    </div>
  );
});
CampMealPlanRow.displayName = "CampMealPlanRow";

export { CampMealPlanRow };
