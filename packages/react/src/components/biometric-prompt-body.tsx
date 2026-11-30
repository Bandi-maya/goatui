"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { AuFingerprint } from "./auth-extras-shared";

export interface BiometricPromptBodyProps {
  title?: string;
  description?: string;
  biometricLabel?: string;
  onBiometric?: () => void;
  fallbackLabel?: string;
  onFallback?: () => void;
  className?: string;
}

/* Sheet body only - mount inside any bottom sheet container. */
const BiometricPromptBody = React.forwardRef<HTMLDivElement, BiometricPromptBodyProps>(
  (
    {
      title = "Unlock with biometrics",
      description = "Confirm it's you to continue. Your biometric data never leaves this device.",
      biometricLabel = "Use biometrics",
      onBiometric,
      fallbackLabel = "Use password instead",
      onFallback,
      className,
    },
    ref,
  ) => (
    <div ref={ref} className={cn("flex flex-col items-center gap-4 px-2 py-4 text-center", className)}>
      <span className="rounded-full bg-muted p-4 text-foreground"><AuFingerprint width={28} height={28} /></span>
      <div>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="mx-auto mt-1 max-w-xs text-xs text-muted-foreground">{description}</p>
      </div>
      {onBiometric ? (
        <button
          type="button"
          onClick={onBiometric}
          className="w-full max-w-xs rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          {biometricLabel}
        </button>
      ) : null}
      {onFallback ? (
        <button type="button" onClick={onFallback} className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground">
          {fallbackLabel}
        </button>
      ) : null}
    </div>
  ),
);
BiometricPromptBody.displayName = "BiometricPromptBody";
export { BiometricPromptBody };
