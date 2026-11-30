"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PressMention { name: string; /** Short quote under the name. */ quote?: string }

export interface PressLogoStripProps extends React.HTMLAttributes<HTMLElement> {
  mentions: PressMention[];
  /** Lead-in text. */
  label?: string;
}

/** An "As seen in" strip. Publications are set as text wordmarks (no images to load), each with an optional pull quote. Wraps instead of scrolling. */
const PressLogoStrip = React.forwardRef<HTMLElement, PressLogoStripProps>(({ mentions, label = "As seen in", className, ...props }, ref) => (
  <section ref={ref} aria-label={label} className={cn("w-[40rem] max-w-full text-center", className)} {...props}>
    <p className="m-0 mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">{label}</p>
    <ul className="m-0 flex list-none flex-wrap items-start justify-center gap-x-8 gap-y-4 p-0">
      {mentions.map((m) => (
        <li key={m.name} className="max-w-40"><span className="block font-serif text-xl font-semibold italic tracking-tight text-foreground/80">{m.name}</span>{m.quote && <span className="mt-1 block text-xs leading-4 text-muted-foreground">{m.quote}</span>}</li>
      ))}
    </ul>
  </section>
));
PressLogoStrip.displayName = "PressLogoStrip";

export { PressLogoStrip };
