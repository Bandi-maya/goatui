import * as React from "react";
import { cn } from "../lib/utils";
import { DietaryTags, type DietaryTag } from "./dietary-tags";

export interface FoodMenuItem {
  id: string;
  name: string;
  description?: string;
  /** Price in major units (12.5 for 12.50). */
  price: number;
  tags?: readonly DietaryTag[];
  soldOut?: boolean;
}

export interface FoodMenuSection {
  id: string;
  title: string;
  description?: string;
  items: readonly FoodMenuItem[];
}

export interface MenuSectionListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  sections: readonly FoodMenuSection[];
  currency?: string;
  locale?: string;
  onSelect?: (item: FoodMenuItem) => void;
  emptyText?: string;
}

/** Menu grouped into titled sections with prices, dietary tags and a sold-out state. Items are buttons when onSelect is given. */
const MenuSectionList = React.forwardRef<HTMLDivElement, MenuSectionListProps>(({ sections, currency = "USD", locale, onSelect, emptyText = "Menu coming soon.", className, ...props }, ref) => {
  const fmt = new Intl.NumberFormat(locale, { style: "currency", currency });
  const nonEmpty = sections.filter((s) => s.items.length > 0);
  if (nonEmpty.length === 0) return <p className="py-6 text-center text-xs text-muted-foreground">{emptyText}</p>;
  return (
    <div ref={ref} className={cn("space-y-6", className)} {...props}>
      {nonEmpty.map((s) => (
        <section key={s.id} aria-labelledby={`menu-${s.id}`}>
          <h3 id={`menu-${s.id}`} className="text-base font-semibold">{s.title}</h3>
          {s.description && <p className="text-xs text-muted-foreground">{s.description}</p>}
          <ul className="mt-2 divide-y divide-border">
            {s.items.map((it) => {
              const body = (
                <>
                  <span className="min-w-0 flex-1 text-left">
                    <span className={cn("block text-sm font-medium", it.soldOut && "text-muted-foreground line-through")}>{it.name}</span>
                    {it.description && <span className="block text-xs text-muted-foreground">{it.description}</span>}
                    {it.tags && it.tags.length > 0 && <DietaryTags tags={it.tags} className="mt-1" />}
                  </span>
                  <span className="shrink-0 text-right text-sm tabular-nums">
                    {fmt.format(it.price)}
                    {it.soldOut && <span className="block text-[11px] text-muted-foreground">Sold out</span>}
                  </span>
                </>
              );
              return (
                <li key={it.id}>
                  {onSelect ? (
                    <button type="button" disabled={it.soldOut} onClick={() => onSelect(it)} className="flex min-h-12 w-full cursor-pointer items-start gap-3 py-2 transition-colors hover:bg-muted/50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{body}</button>
                  ) : (
                    <div className="flex items-start gap-3 py-2">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
});
MenuSectionList.displayName = "MenuSectionList";

export { MenuSectionList };
