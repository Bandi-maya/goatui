"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface Speaker {
  name: string;
  role?: string;
  talk?: string;
  /** Avatar slot. */
  avatar?: React.ReactNode;
}

export interface SpeakerLineupCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  "aria-label": string;
  title?: string;
  sub?: string;
  speakers?: Speaker[];
}

/** Speaker lineup: avatar mini-cards whose talk titles sit under each name. */
const SpeakerLineupCard = React.forwardRef<HTMLElement, SpeakerLineupCardProps>(
  ({ className, "aria-label": ariaLabel, title, sub, speakers = [], ...props }, ref) => (
    <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
        {title && <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h2>}
        {sub && <p className="mt-1 text-sm text-muted-foreground">{sub}</p>}
        {speakers.length > 0 && (
          <ul className={cn("grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4", (title || sub) && "mt-6")}>
            {speakers.map((s) => (
              <li
                key={s.name}
                className="group rounded-xl border border-border bg-card p-4 text-center transition-all hover:-translate-y-0.5 hover:shadow-sm motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className="mx-auto inline-flex size-14 items-center justify-center overflow-hidden rounded-full bg-muted ring-2 ring-border transition-colors group-hover:ring-primary motion-reduce:transition-none">
                  {s.avatar ?? <span className="text-sm font-semibold text-muted-foreground">{s.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>}
                </span>
                <p className="mt-3 text-sm font-semibold text-foreground">{s.name}</p>
                {s.role && <p className="text-xs text-muted-foreground">{s.role}</p>}
                {s.talk && <p className="mt-2 text-xs leading-snug text-muted-foreground">“{s.talk}”</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
);
SpeakerLineupCard.displayName = "SpeakerLineupCard";

export { SpeakerLineupCard };
