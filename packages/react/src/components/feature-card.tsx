import * as React from "react";
import { cn } from "../lib/utils";

export interface FeatureCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: string;
  description: string;
  /** Icon node, shown in a tinted square. Decorative. */
  icon?: React.ReactNode;
  /** Makes the whole card a link. */
  href?: string;
}

/** One product feature: icon, title and a short description. */
const FeatureCard = React.forwardRef<HTMLDivElement, FeatureCardProps>(({ title, description, icon, href, className, ...props }, ref) => (
  <div ref={ref} className={cn("relative flex flex-col gap-3 rounded-xl border border-border bg-card p-5 text-card-foreground transition-colors", href && "hover:bg-accent", className)} {...props}>
    {icon ? <span aria-hidden className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">{icon}</span> : null}
    <h3 className="font-semibold">
      {href ? (
        <a href={href} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:rounded-xl">
          {title}
        </a>
      ) : (
        title
      )}
    </h3>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>
));
FeatureCard.displayName = "FeatureCard";
export { FeatureCard };
