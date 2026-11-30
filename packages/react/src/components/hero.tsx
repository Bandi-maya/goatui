import * as React from "react";
import { cn } from "../lib/utils";

export interface HeroProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Small line above the title. */
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons or links, rendered in a row under the description. */
  actions?: React.ReactNode;
  /** Content under the actions (logos, avatars, stats). */
  footer?: React.ReactNode;
  align?: "center" | "start";
  /** Heading level for the title. */
  headingLevel?: 1 | 2 | 3;
  /** Rendered behind everything, e.g. an AuroraBackground layer. */
  background?: React.ReactNode;
}

/** Base hero section. Other hero variants compose it. */
const Hero = React.forwardRef<HTMLElement, HeroProps>(
  ({ eyebrow, title, description, actions, footer, align = "center", headingLevel = 1, background, className, children, ...props }, ref) => {
    const H = `h${headingLevel}` as "h1" | "h2" | "h3";
    return (
      <section ref={ref} className={cn("relative isolate overflow-hidden bg-background px-6 py-20 text-foreground sm:py-28", className)} {...props}>
        {background ? <div aria-hidden className="absolute inset-0 -z-10">{background}</div> : null}
        <div className={cn("mx-auto flex max-w-3xl flex-col gap-5", align === "center" ? "items-center text-center" : "items-start text-left")}>
          {eyebrow ? <div data-hero-eyebrow className="text-sm font-medium text-muted-foreground">{eyebrow}</div> : null}
          <H className="text-balance text-4xl font-extrabold tracking-tight sm:text-6xl">{title}</H>
          {description ? <p className="max-w-xl text-pretty text-base text-muted-foreground sm:text-lg">{description}</p> : null}
          {actions ? <div data-hero-actions className={cn("mt-2 flex flex-wrap gap-3", align === "center" && "justify-center")}>{actions}</div> : null}
          {children}
          {footer ? <div data-hero-footer className="mt-6 w-full">{footer}</div> : null}
        </div>
      </section>
    );
  }
);
Hero.displayName = "Hero";
export { Hero };
