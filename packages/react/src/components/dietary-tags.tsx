import * as React from "react";
import { cn } from "../lib/utils";

export type DietaryTag = "vegan" | "vegetarian" | "gluten-free" | "dairy-free" | "nut-free" | "halal" | "spicy" | (string & {});

const LABELS: Record<string, string> = { vegan: "Vegan", vegetarian: "Vegetarian", "gluten-free": "Gluten free", "dairy-free": "Dairy free", "nut-free": "Nut free", halal: "Halal", spicy: "Spicy" };
const label = (t: string) => LABELS[t] ?? t;

export interface DietaryTagsProps extends React.HTMLAttributes<HTMLUListElement> {
  tags: readonly DietaryTag[];
  /** Show at most this many, then "+N". */
  max?: number;
}

/** Row of dietary and allergen tags. Text only, no colour meaning. */
const DietaryTags = React.forwardRef<HTMLUListElement, DietaryTagsProps>(({ tags, max, className, ...props }, ref) => {
  if (tags.length === 0) return null;
  const shown = max === undefined ? tags : tags.slice(0, max);
  const extra = tags.length - shown.length;
  return (
    <ul ref={ref} aria-label="Dietary information" className={cn("flex flex-wrap gap-1.5", className)} {...props}>
      {shown.map((t) => (
        <li key={t} className="rounded-full border border-border bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">{label(t)}</li>
      ))}
      {extra > 0 && <li className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground" aria-label={`${extra} more`}>+{extra}</li>}
    </ul>
  );
});
DietaryTags.displayName = "DietaryTags";

export { DietaryTags };
