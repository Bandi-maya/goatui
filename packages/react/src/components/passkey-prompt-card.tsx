"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { AuKey } from "./auth-extras-shared";

export interface PasskeyPromptCardProps {
  title?: string;
  description?: string;
  continueLabel?: string;
  onContinue?: () => void;
  skipLabel?: string;
  onSkip?: () => void;
  className?: string;
}

const PasskeyPromptCard = React.forwardRef<HTMLDivElement, PasskeyPromptCardProps>(
  (
    {
      title = "Sign in faster with a passkey",
      description = "Use your fingerprint, face or device PIN. No password to remember or type.",
      continueLabel = "Create passkey",
      onContinue,
      skipLabel = "Not now",
      onSkip,
      className,
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn("flex items-start gap-4 rounded-xl border border-border bg-card p-5", className)}
    >
      <span className="rounded-lg bg-muted p-2.5 text-foreground"><AuKey width={20} height={20} /></span>
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        <div className="mt-3 flex items-center gap-3">
          {onContinue ? (
            <button
              type="button"
              onClick={onContinue}
              className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-90"
            >
              {continueLabel}
            </button>
          ) : null}
          {onSkip ? (
            <button type="button" onClick={onSkip} className="text-xs text-muted-foreground hover:text-foreground">
              {skipLabel}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  ),
);
PasskeyPromptCard.displayName = "PasskeyPromptCard";
export { PasskeyPromptCard };
