"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CookIngredient {
  id: string;
  /** Ingredient name. */
  name: string;
  /** Allergens it contains, for example milk, gluten. */
  allergens: string[];
}

export interface CookAllergenRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Ingredients used in the class. */
  ingredients: CookIngredient[];
  /** Allergens the booker told the school about. */
  told: string[];
}

/** An ingredients and allergens row. Each ingredient with its allergens as words. The ones that hold an allergen the booker told the school about take a dashed warning frame and the word Matches, and a line counts them (2 ingredients match what you told us). With none told it says No allergens told. The lists are props, nothing is judged or advised. */
const CookAllergenRow = React.forwardRef<HTMLDivElement, CookAllergenRowProps>(({ ingredients, told, className, ...props }, ref) => {
  const lower = told.map((t) => t.toLowerCase());
  const hit = (i: CookIngredient) => i.allergens.some((a) => lower.includes(a.toLowerCase()));
  const n = ingredients.filter(hit).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p className="text-xs text-muted-foreground">{told.length > 0 ? `You told us: ${told.join(", ")}` : "No allergens told"}</p>
      <ul className="mt-1 flex flex-col gap-1">{ingredients.map((i) => { const m = hit(i); return (
        <li key={i.id} className={cn("flex flex-wrap items-baseline justify-between gap-x-2 rounded-md border-2 px-2 py-1 text-xs", m ? "border-dashed border-warning" : "border-transparent")}><span className="font-semibold text-foreground">{i.name}</span><span className="text-muted-foreground">{i.allergens.length > 0 ? `Contains ${i.allergens.join(", ")}` : "No listed allergens"}{m ? ", Matches" : ""}</span></li>); })}</ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{told.length === 0 ? "Nothing to compare" : n === 0 ? "No ingredients match what you told us" : `${n} ${n === 1 ? "ingredient matches" : "ingredients match"} what you told us`}</p>
    </div>
  );
});
CookAllergenRow.displayName = "CookAllergenRow";

export { CookAllergenRow };
