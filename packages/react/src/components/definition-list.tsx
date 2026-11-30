import * as React from "react";
import { cn } from "../lib/utils";

export interface DefinitionItem {
  term: React.ReactNode;
  /** One definition, or several for a term with more than one. */
  definition: React.ReactNode | React.ReactNode[];
  id?: string;
}

export interface DefinitionListProps extends React.HTMLAttributes<HTMLDListElement> {
  items: DefinitionItem[];
  /** "stacked" puts the term over the definition; "inline" uses two columns from the sm breakpoint. Default "stacked". */
  layout?: "stacked" | "inline";
}

/** Glossary-style description list. Real dl, dt and dd markup. */
export const DefinitionList = React.forwardRef<HTMLDListElement, DefinitionListProps>(({ items, layout = "stacked", className, ...props }, ref) => (
  <dl ref={ref} className={cn("divide-y divide-border", className)} {...props}>
    {items.map((it, i) => {
      const defs = Array.isArray(it.definition) ? it.definition : [it.definition];
      return (
        <div key={it.id ?? i} className={cn("py-3", layout === "inline" && "sm:grid sm:grid-cols-[12rem_1fr] sm:gap-4")}>
          <dt className="font-semibold text-foreground">{it.term}</dt>
          <div>
            {defs.map((d, j) => (
              <dd key={j} className="text-muted-foreground">{d}</dd>
            ))}
          </div>
        </div>
      );
    })}
  </dl>
));
DefinitionList.displayName = "DefinitionList";
