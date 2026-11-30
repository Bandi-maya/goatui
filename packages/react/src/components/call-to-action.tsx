import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/utils";

const ctaVariants = cva("flex gap-6 rounded-2xl p-8", {
  variants: {
    tone: {
      card: "border border-border bg-card text-card-foreground",
      primary: "bg-primary text-primary-foreground",
      muted: "bg-muted text-foreground",
    },
    align: {
      center: "flex-col items-center text-center",
      split: "flex-col items-start sm:flex-row sm:items-center sm:justify-between",
    },
  },
  defaultVariants: { tone: "card", align: "center" },
});

export interface CallToActionProps extends Omit<React.HTMLAttributes<HTMLElement>, "title">, VariantProps<typeof ctaVariants> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons or links. Pass a primary and an optional secondary. */
  actions?: React.ReactNode;
  eyebrow?: React.ReactNode;
}

/** Marketing section that asks for one thing. Content is slots, so it works with any Button or link. */
const CallToAction = React.forwardRef<HTMLElement, CallToActionProps>(({ title, description, actions, eyebrow, tone, align, className, ...props }, ref) => (
  <section ref={ref} className={cn(ctaVariants({ tone, align }), className)} {...props}>
    <div className="max-w-xl">
      {eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-wider opacity-70">{eyebrow}</p>}
      <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
      {description && <p className={cn("mt-2 text-sm", tone === "primary" ? "opacity-80" : "text-muted-foreground")}>{description}</p>}
    </div>
    {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
  </section>
));
CallToAction.displayName = "CallToAction";

export { CallToAction, ctaVariants };
