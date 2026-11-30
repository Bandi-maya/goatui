"use client";

import * as React from "react";
import { primaryBtn, quietBtn } from "../lib/legal-kit";
import { PreferenceTogglePanel, type ConsentCategory } from "./preference-toggle-panel";
import { cn } from "../lib/utils";

export interface CookieConsentBannerProps {
  categories: readonly ConsentCategory[];
  /** Called once with the final choices, from Accept all, Reject optional or Save. */
  onDecision?: (choices: Record<string, boolean>) => void;
  policyHref?: string;
  className?: string;
}

/** Cookie banner with categories. Accept all and Reject optional are equal buttons; Customize opens per-category switches. Hides after a decision. */
function CookieConsentBanner({ categories, onDecision, policyHref, className }: CookieConsentBannerProps) {
  const [done, setDone] = React.useState(false);
  const [custom, setCustom] = React.useState(false);
  if (done) return null;
  const decide = (on: boolean) => { const c = Object.fromEntries(categories.map((x) => [x.id, x.required ? true : on])); onDecision?.(c); setDone(true); };
  return (
    <div role="region" aria-label="Cookie consent" className={cn("w-full max-w-xl rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-lg", className)}>
      {custom ? (
        <PreferenceTogglePanel categories={categories} className="border-0 p-0" onSave={(c) => { onDecision?.(c); setDone(true); }} />
      ) : (
        <>
          <p className="text-sm font-semibold">We use cookies</p>
          <p className="mt-1 text-sm text-muted-foreground">Some are needed for the site to work. Others help us understand use and improve it. You choose.{policyHref && <> <a href={policyHref} className="underline underline-offset-4">Cookie policy</a>.</>}</p>
          <div className="mt-3 flex flex-wrap gap-2"><button type="button" className={quietBtn} onClick={() => decide(false)}>Reject optional</button><button type="button" className={quietBtn} onClick={() => setCustom(true)}>Customize</button><button type="button" className={primaryBtn} onClick={() => decide(true)}>Accept all</button></div>
        </>
      )}
    </div>
  );
}

export { CookieConsentBanner };
