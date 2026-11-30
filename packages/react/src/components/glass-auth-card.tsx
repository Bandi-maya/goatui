"use client";

import * as React from "react";
import { GlassPanel, type GlassPanelProps } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassAuthCardProps extends Omit<GlassPanelProps, "children" | "onSubmit"> {
  title?: string;
  description?: string;
  /** Called with the email when a valid address is submitted. */
  onSubmit?: (email: string) => void;
  submitLabel?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Magic link sign-in card on a liquid glass lens. Enables Send only for a valid email. */
const GlassAuthCard = React.forwardRef<HTMLDivElement, GlassAuthCardProps>(
  ({ title = "Sign in", description = "Magic link, no password.", onSubmit, submitLabel = "Send magic link", height = 340, className, ...props }, ref) => {
    const [email, setEmail] = React.useState("");
    const [sent, setSent] = React.useState(false);
    const id = React.useId();
    const ok = EMAIL.test(email);
    return (
      <GlassPanel ref={ref} height={height} className={cn("max-w-sm", className)} {...props}>
        <div className="w-full text-left">
          <strong className="block text-base font-semibold">{title}</strong>
          <p className="text-sm text-white/80">{description}</p>
          {sent ? (
            <p role="status" className="mt-4 text-sm">
              Link sent to <strong>{email}</strong>
            </p>
          ) : (
            <form
              className="mt-4 flex flex-col gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (!ok) return;
                setSent(true);
                onSubmit?.(email);
              }}
            >
              <label htmlFor={id} className="text-xs font-medium text-white/80">Email</label>
              <input
                id={id}
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@studio.com"
                className="min-h-11 rounded-lg border border-white/30 bg-white/10 px-3 text-sm text-white placeholder:text-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <button
                type="submit"
                disabled={!ok}
                className="min-h-11 rounded-lg bg-white text-sm font-semibold text-black transition-[transform,opacity] active:scale-[0.98] disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {submitLabel}
              </button>
            </form>
          )}
        </div>
      </GlassPanel>
    );
  }
);
GlassAuthCard.displayName = "GlassAuthCard";

export { GlassAuthCard };
