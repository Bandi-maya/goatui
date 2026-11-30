import * as React from "react";
import { cn } from "../lib/utils";

export interface NutrientRow {
  label: string;
  /** Amount in grams, or the unit given. */
  amount: number;
  unit?: string;
  /** % of daily value, when known. */
  dailyValue?: number;
  /** Indent as a sub-row, e.g. Sugars under Carbohydrate. */
  indent?: boolean;
}

export interface NutritionFactsLabelProps extends React.HTMLAttributes<HTMLElement> {
  calories: number;
  nutrients: readonly NutrientRow[];
  servingSize?: string;
  servingsPerContainer?: number;
  title?: string;
}

/** Nutrition facts panel in a neutral, token-styled layout. Not a regulatory label: check local labelling rules before shipping packaged food. */
const NutritionFactsLabel = React.forwardRef<HTMLElement, NutritionFactsLabelProps>(({ calories, nutrients, servingSize, servingsPerContainer, title = "Nutrition facts", className, ...props }, ref) => (
  <section ref={ref} aria-label={title} className={cn("w-64 rounded-lg border-2 border-foreground bg-card p-3 text-card-foreground", className)} {...props}>
    <h3 className="text-xl font-extrabold leading-none">{title}</h3>
    {servingsPerContainer !== undefined && <p className="mt-1 text-xs">{servingsPerContainer} servings per container</p>}
    {servingSize && <p className="flex justify-between border-b-8 border-foreground pb-1 text-sm font-semibold"><span>Serving size</span><span>{servingSize}</span></p>}
    <p className="flex items-end justify-between border-b-4 border-foreground py-1"><span className="text-sm font-bold">Calories</span><span className="text-3xl font-extrabold tabular-nums leading-none">{calories}</span></p>
    <p className="border-b border-foreground py-0.5 text-right text-[11px] font-semibold">% Daily value</p>
    <ul>
      {nutrients.map((n) => (
        <li key={n.label} className={cn("flex justify-between border-b border-border py-0.5 text-sm", n.indent && "pl-4")}>
          <span><span className={cn(!n.indent && "font-semibold")}>{n.label}</span> <span className="tabular-nums">{n.amount}{n.unit ?? "g"}</span></span>
          {n.dailyValue !== undefined && <span className="font-semibold tabular-nums">{n.dailyValue}%</span>}
        </li>
      ))}
    </ul>
  </section>
));
NutritionFactsLabel.displayName = "NutritionFactsLabel";

export { NutritionFactsLabel };
