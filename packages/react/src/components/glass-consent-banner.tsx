"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface, glassFocus } from "./glass-surface";

export interface GlassConsentBannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  acceptLabel?: string;
  declineLabel?: string;
  onAccept: () => void;
  onDecline: () => void;
}

/** Consent banner on a glass lens. Not modal: the page behind stays usable. */
export function GlassConsentBanner({ title = "Cookies", description, acceptLabel = "Accept all", declineLabel = "Essential only", onAccept, onDecline, className, ...props }: GlassConsentBannerProps) {
  const btn = cn("min-h-11 rounded-full px-4 text-sm font-medium", glassFocus);
  return (
    <div role="dialog" aria-label={typeof title === "string" ? title : "Consent"} aria-modal="false" className={cn("w-full", className)} {...props}>
      <GlassSurface radius={20} className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <strong className="block text-sm">{title}</strong>
            {description && <p className="m-0 mt-0.5 text-xs text-white/65">{description}</p>}
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={onDecline} className={cn(btn, "border border-white/30 bg-white/10")}>{declineLabel}</button>
            <button type="button" onClick={onAccept} className={cn(btn, "bg-white text-black")}>{acceptLabel}</button>
          </div>
        </div>
      </GlassSurface>
    </div>
  );
}
