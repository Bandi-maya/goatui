"use client";

import * as React from "react";
import { GlassPanel, type GlassPanelProps } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassHeroAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface GlassHeroProps extends Omit<GlassPanelProps, "children"> {
  /** Small text above the headline. */
  eyebrow?: string;
  /** Headline, rendered as h1. */
  headline: string;
  body?: string;
  primary?: GlassHeroAction;
  secondary?: GlassHeroAction;
}

const base = "inline-flex min-h-11 items-center rounded-full px-6 text-sm font-semibold transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function Action({ a, cls }: { a: GlassHeroAction; cls: string }) {
  return a.href ? <a href={a.href} onClick={a.onClick} className={cls}>{a.label}</a> : <button type="button" onClick={a.onClick} className={cls}>{a.label}</button>;
}

/** Hero block on a glass lens with a headline and up to two real actions. */
const GlassHero = React.forwardRef<HTMLDivElement, GlassHeroProps>(({ eyebrow, headline, body, primary, secondary, height, className, ...props }, ref) => (
  <GlassPanel ref={ref} height={height ?? 280} radius={20} className={cn("w-full", className)} {...props}>
    <section className="w-full px-2 text-center text-white">
      {eyebrow && <p className="text-xs font-semibold tracking-wide uppercase text-white/80">{eyebrow}</p>}
      <h1 className="mt-1 text-3xl font-bold text-balance">{headline}</h1>
      {body && <p className="mx-auto mt-2 max-w-md text-sm text-white/85">{body}</p>}
      {(primary || secondary) && (
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {primary && <Action a={primary} cls={cn(base, "bg-white text-black")} />}
          {secondary && <Action a={secondary} cls={cn(base, "border border-white/50 hover:bg-white/10")} />}
        </div>
      )}
    </section>
  </GlassPanel>
));
GlassHero.displayName = "GlassHero";

export { GlassHero };
