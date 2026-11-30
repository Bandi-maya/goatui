import * as React from "react";
import { cn } from "../lib/utils";

export interface KeyTakeawaysProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  items: React.ReactNode[];
  /** Heading text. Default "Key takeaways". */
  title?: string;
  /** Heading level. Default 2. */
  headingLevel?: 2 | 3 | 4;
}

/** Boxed summary list for the top of an article. */
export const KeyTakeaways = React.forwardRef<HTMLElement, KeyTakeawaysProps>(({ items, title = "Key takeaways", headingLevel = 2, className, ...props }, ref) => {
  const H = `h${headingLevel}` as "h2" | "h3" | "h4";
  return (
    <section ref={ref} aria-label={title} className={cn("my-6 rounded-xl border border-border bg-muted/50 p-5", className)} {...props}>
      <H className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground">{title}</H>
      <ul className="space-y-2">
        {items.map((it, i) => (
          <li key={i} className="flex gap-3 text-foreground">
            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </section>
  );
});
KeyTakeaways.displayName = "KeyTakeaways";
