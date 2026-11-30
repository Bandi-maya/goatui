"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck } from "../lib/sections";

export interface EnterpriseContactCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  eyebrow?: string;
  title?: string;
  sub?: string;
  bullets?: string[];
  contactName?: string;
  contactRole?: string;
  contactEmail?: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
}

/** Enterprise contact card: pitch copy on the left, a contact panel with a CTA on the right. */
const EnterpriseContactCard = React.forwardRef<HTMLElement, EnterpriseContactCardProps>(
  (
    {
      className,
      "aria-label": ariaLabel,
      eyebrow = "Enterprise",
      title = "Need security reviews and SSO?",
      sub,
      bullets = [],
      contactName,
      contactRole,
      contactEmail,
      ctaLabel = "Talk to us",
      ctaHref,
      onCtaClick,
      ...props
    },
    ref
  ) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="grid gap-6 rounded-2xl border border-border bg-card p-5 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:gap-8 sm:p-8">
          <div className="min-w-0">
            {eyebrow && <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{eyebrow}</p>}
            {title && <h2 className="mt-2 text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>}
            {sub && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{sub}</p>}
            {bullets.length > 0 && (
              <ul className="mt-4 space-y-2">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <IconCheck size={16} className="mt-0.5 shrink-0 text-primary" />
                    <span className="min-w-0">{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="flex flex-col justify-center rounded-xl bg-muted/50 p-5">
            {contactName && <p className="text-sm font-semibold text-foreground">{contactName}</p>}
            {contactRole && <p className="text-xs text-muted-foreground">{contactRole}</p>}
            {contactEmail && (
              <a
                href={`mailto:${contactEmail}`}
                className="mt-2 inline-flex min-h-11 items-center break-all rounded-lg text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {contactEmail}
              </a>
            )}
            {ctaLabel && (
              <a
                href={ctaHref ?? "#"}
                onClick={onCtaClick}
                className="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {ctaLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
);
EnterpriseContactCard.displayName = "EnterpriseContactCard";

export { EnterpriseContactCard };
