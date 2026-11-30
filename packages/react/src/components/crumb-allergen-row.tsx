"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CrumbLevel = "contains" | "may" | "free";

export interface CrumbAllergenItem {
  id: string;
  /** Bread as written. */
  name: string;
  /** One level for each allergen, in the order of the allergens prop. */
  levels: CrumbLevel[];
}

export interface CrumbAllergenRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Allergens listed as columns, for example Gluten, Milk, Sesame. */
  allergens: string[];
  /** Breads as rows. */
  items: CrumbAllergenItem[];
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const WORD: Record<CrumbLevel, string> = { contains: "Contains", may: "May contain", free: "Free" };

/** An allergen grid row. Breads as rows and allergens as columns, each cell with a short word (Has, May, Free) and a mark (solid square, dashed square, open square), with the full phrase for screen readers. A line counts the breads free of every listed allergen (1 of 3 breads free of all listed). Levels are props from the bakery's records, nothing is advised. */
const CrumbAllergenRow = React.forwardRef<HTMLDivElement, CrumbAllergenRowProps>(({ allergens, items, className, ...props }, ref) => {
  const clear = items.filter((i) => allergens.every((_, k) => (i.levels[k] ?? "free") === "free")).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <table className="w-full border-collapse text-left text-xs text-foreground">
        <thead><tr><th scope="col" className="pb-1 pr-2 font-semibold">Bread</th>{allergens.map((a) => <th key={a} scope="col" className="pb-1 text-center font-semibold">{a}</th>)}</tr></thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.id} className="border-t-2 border-border"><th scope="row" className="py-1 pr-2 text-sm font-semibold">{i.name}</th>{allergens.map((a, k) => { const l = i.levels[k] ?? "free"; return <td key={a} className="py-1 text-center"><span aria-hidden className={cn("mx-auto block h-3 w-3 rounded-md border-2 border-foreground", l === "contains" ? "bg-foreground" : l === "may" ? "border-dashed bg-card" : "bg-card")} /><span className="sr-only">{WORD[l]}</span><span aria-hidden className="text-[10px]">{l === "contains" ? "Has" : l === "may" ? "May" : "Free"}</span></td>; })}</tr>
          ))}
        </tbody>
      </table>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{clear} of {plural(items.length, "bread")} free of all listed</p>
    </div>
  );
});
CrumbAllergenRow.displayName = "CrumbAllergenRow";

export { CrumbAllergenRow };
