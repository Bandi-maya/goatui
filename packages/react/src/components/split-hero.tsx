import * as React from "react";
import { cn } from "../lib/utils";

export interface SplitHeroProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  /** Image, video or any node shown beside the copy. */
  media: React.ReactNode;
  /** Which side the media sits on from `md` up. Stacks on small screens. */
  mediaSide?: "start" | "end";
}

/** Copy on one side, media on the other. */
const SplitHero = React.forwardRef<HTMLElement, SplitHeroProps>(
  ({ eyebrow, title, description, actions, media, mediaSide = "end", className, ...props }, ref) => (
    <section ref={ref} className={cn("bg-background px-6 py-16 text-foreground sm:py-24", className)} {...props}>
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <div className={cn("flex flex-col items-start gap-5", mediaSide === "start" && "md:order-2")}>
          {eyebrow ? <div className="text-sm font-medium text-muted-foreground">{eyebrow}</div> : null}
          <h1 className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
          {description ? <p className="max-w-md text-muted-foreground sm:text-lg">{description}</p> : null}
          {actions ? <div className="mt-2 flex flex-wrap gap-3">{actions}</div> : null}
        </div>
        <div data-hero-media className={cn("overflow-hidden rounded-xl border border-border bg-card", mediaSide === "start" && "md:order-1")}>
          {media}
        </div>
      </div>
    </section>
  )
);
SplitHero.displayName = "SplitHero";
export { SplitHero };
