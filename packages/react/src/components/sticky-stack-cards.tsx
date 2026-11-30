import * as React from "react";
import { cn } from "../lib/utils";

export interface StickyStackCardsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** One node per card. */
  cards: React.ReactNode[];
  /** Top offset in px where cards stick. */
  top?: number;
  /** Extra offset per card so earlier cards peek out. */
  step?: number;
}

/** Cards that stack on top of each other as the page scrolls. Pure CSS sticky, no scroll listeners. */
const StickyStackCards = React.forwardRef<HTMLDivElement, StickyStackCardsProps>(({ cards, top = 24, step = 16, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col gap-6", className)} {...props}>
    {cards.map((c, i) => (
      <div key={i} data-stack-card className="sticky rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm" style={{ top: top + i * step }}>
        {c}
      </div>
    ))}
  </div>
));
StickyStackCards.displayName = "StickyStackCards";
export { StickyStackCards };
