"use client";

import * as React from "react";
import { GlassPanel, type GlassPanelProps } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassBannerProps extends Omit<GlassPanelProps, "children" | "onChange"> {
  /** Bold lead-in. */
  title: string;
  message: string;
  /** Optional link. */
  action?: { label: string; href: string };
  /** Called after the banner is dismissed. */
  onDismiss?: () => void;
}

/** Dismissible announcement banner on a glass lens. Hides itself when dismissed. */
const GlassBanner = React.forwardRef<HTMLDivElement, GlassBannerProps>(({ title, message, action, onDismiss, height = 84, className, ...props }, ref) => {
  const [shown, setShown] = React.useState(true);
  if (!shown) return null;
  return (
    <GlassPanel ref={ref} height={height} radius={18} inset={6} className={cn("w-full", className)} {...props}>
      <div role="region" aria-label="Announcement" className="flex w-full items-center gap-3 text-left text-sm text-white">
        <p className="min-w-0 flex-1"><strong>{title}</strong> <span className="text-white/85">{message}</span></p>
        {action && <a href={action.href} className="inline-flex min-h-11 shrink-0 items-center rounded-full px-3 font-semibold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{action.label}</a>}
        <button type="button" aria-label="Dismiss banner" onClick={() => { setShown(false); onDismiss?.(); }} className="flex size-11 shrink-0 items-center justify-center rounded-full transition-transform hover:bg-white/10 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <svg viewBox="0 0 10 10" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M2 2l6 6M8 2 2 8" /></svg>
        </button>
      </div>
    </GlassPanel>
  );
});
GlassBanner.displayName = "GlassBanner";

export { GlassBanner };
