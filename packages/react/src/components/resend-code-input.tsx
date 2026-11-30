"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { VerificationCodeInput } from "./verification-code-input";

export interface ResendCodeInputProps {
  length?: number;
  onChange?: (code: string) => void;
  onComplete?: (code: string) => void;
  error?: string | null;
  /** Cooldown between resends, seconds. */
  resendAfter?: number;
  onResend?: () => void;
  /** Where the code was sent, shown in the helper text. */
  destination?: string;
  className?: string;
}

const ResendCodeInput = React.forwardRef<HTMLDivElement, ResendCodeInputProps>(
  (
    { length = 6, onChange, onComplete, error, resendAfter = 30, onResend, destination, className },
    ref,
  ) => {
    const [left, setLeft] = React.useState(resendAfter);

    React.useEffect(() => {
      if (left <= 0 || typeof window === "undefined") return;
      const t = window.setInterval(() => {
        setLeft((s) => {
          if (s <= 1) {
            window.clearInterval(t);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
      return () => window.clearInterval(t);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [left <= 0]);

    const resend = () => {
      if (left > 0) return;
      onResend?.();
      setLeft(resendAfter);
    };

    return (
      <div ref={ref} className={cn("flex flex-col items-start gap-3", className)}>
        <VerificationCodeInput length={length} onChange={onChange} onComplete={onComplete} error={error} />
        <p className="text-xs text-muted-foreground">
          {destination ? <>Code sent to <span className="font-medium text-foreground">{destination}</span>. </> : null}
          {left > 0 ? (
            <span data-testid="resend-countdown">Resend in {left}s</span>
          ) : (
            <button
              type="button"
              onClick={resend}
              className="font-medium text-foreground underline underline-offset-2 hover:opacity-80"
            >
              Resend code
            </button>
          )}
        </p>
      </div>
    );
  },
);
ResendCodeInput.displayName = "ResendCodeInput";
export { ResendCodeInput };
