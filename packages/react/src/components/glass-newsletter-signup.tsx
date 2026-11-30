"use client";

import * as React from "react";
import { GlassPanel, type GlassPanelProps } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassNewsletterSignupProps extends Omit<GlassPanelProps, "children" | "onSubmit"> {
  heading?: string;
  description?: string;
  /** Called with a valid email on submit. */
  onSubmit?: (email: string) => void;
}

/** Email signup on a glass lens. Subscribe stays disabled until the address looks valid, then a thank-you replaces the form. */
const GlassNewsletterSignup = React.forwardRef<HTMLDivElement, GlassNewsletterSignupProps>(({ heading = "Monthly updates", description = "One email a month. Leave any time.", onSubmit, height, className, ...props }, ref) => {
  const [email, setEmail] = React.useState("");
  const [done, setDone] = React.useState(false);
  const id = React.useId();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return (
    <GlassPanel ref={ref} height={height ?? (done ? 110 : 170)} radius={18} className={cn("max-w-md", className)} {...props}>
      <div aria-live="polite" className="w-full text-left text-white">
        {done ? (
          <p><strong>You are on the list.</strong> <span className="text-white/80">We sent nothing yet, no noise.</span></p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); if (valid) { onSubmit?.(email); setDone(true); } }}>
            <strong className="text-sm">{heading}</strong>
            <p className="text-xs text-white/80">{description}</p>
            <div className="mt-2 flex gap-2">
              <label htmlFor={id} className="sr-only">Email address</label>
              <input id={id} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@studio.com" className="min-h-11 min-w-0 flex-1 rounded-full border border-white/40 bg-white/10 px-4 text-sm text-white outline-none placeholder:text-white/70 focus-visible:ring-2 focus-visible:ring-ring" />
              <button type="submit" disabled={!valid} className="min-h-11 rounded-full bg-white px-4 text-sm font-semibold text-black transition-[transform,opacity] active:scale-[0.97] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Subscribe</button>
            </div>
          </form>
        )}
      </div>
    </GlassPanel>
  );
});
GlassNewsletterSignup.displayName = "GlassNewsletterSignup";

export { GlassNewsletterSignup };
