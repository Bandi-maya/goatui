"use client";

import * as React from "react";
import { HeroChevron, HeroSub, HeroTitle, type HeroBaseProps } from "../lib/hero";
import { cn } from "../lib/utils";

export interface AnnouncementHeroProps extends Omit<HeroBaseProps, "primaryLabel" | "secondaryLabel"> {
  /** Badge text, e.g. "New: text animation family". */
  badge?: string;
  badgeHref?: string;
  placeholder?: string;
  submitLabel?: string;
  doneText?: string;
  onSubscribe?: (email: string) => void;
}

/** Announcement hero with an email capture card. */
const AnnouncementHero = React.forwardRef<HTMLElement, AnnouncementHeroProps>(
  (
    {
      eyebrow,
      title,
      sub,
      badge,
      badgeHref = "#",
      placeholder = "you@work.com",
      submitLabel = "Notify me",
      doneText = "You are on the list.",
      onSubscribe,
      className,
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) => {
    const [email, setEmail] = React.useState("");
    const [done, setDone] = React.useState(false);
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full rounded-xl border border-border bg-card px-5 py-12 sm:px-8", className)} {...props}>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            {badge && (
              <a href={badgeHref} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-1 text-[11px] font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                {badge}
                <HeroChevron />
              </a>
            )}
            {eyebrow && <p className="mt-2 text-[11px] font-bold uppercase tracking-widest text-primary">{eyebrow}</p>}
            <HeroTitle>{title}</HeroTitle>
            {sub && <HeroSub>{sub}</HeroSub>}
          </div>
          <div className="w-full shrink-0 sm:w-72">
            {done ? (
              <p aria-live="polite" className="rounded-lg border border-border bg-muted/40 p-4 text-xs font-semibold text-foreground">
                {doneText}
              </p>
            ) : (
              <form
                className="flex flex-col gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  const v = email.trim();
                  if (!v) return;
                  setDone(true);
                  onSubscribe?.(v);
                }}
              >
                <input
                  type="email"
                  required
                  placeholder={placeholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email address"
                  className="h-11 rounded-md border border-border bg-card px-3 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <button type="submit" className="flex h-11 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {submitLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    );
  }
);
AnnouncementHero.displayName = "AnnouncementHero";

export { AnnouncementHero };
