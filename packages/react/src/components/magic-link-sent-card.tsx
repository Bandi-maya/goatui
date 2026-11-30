"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { AuMail } from "./auth-extras-shared";

export interface MagicLinkSentCardProps {
  email?: string;
  onResend?: () => void;
  resendAfter?: number;
  onChangeEmail?: () => void;
  className?: string;
}

const MagicLinkSentCard = React.forwardRef<HTMLDivElement, MagicLinkSentCardProps>(
  ({ email = "you@example.com", onResend, resendAfter = 30, onChangeEmail, className }, ref) => {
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
      <div ref={ref} className={cn("flex flex-col items-center rounded-xl border border-border bg-card px-6 py-8 text-center", className)}>
        <span className="rounded-full bg-muted p-3 text-foreground"><AuMail width={22} height={22} /></span>
        <h3 className="mt-4 text-sm font-semibold text-foreground">Check your inbox</h3>
        <p className="mt-1 max-w-xs text-xs text-muted-foreground">
          We sent a sign-in link to <span className="font-medium text-foreground">{email}</span>. It expires in 15 minutes.
        </p>
        <div className="mt-4 flex items-center gap-3 text-xs">
          {onResend ? (
            left > 0 ? (
              <span className="text-muted-foreground" data-testid="magic-resend-countdown">Resend in {left}s</span>
            ) : (
              <button type="button" onClick={resend} className="font-medium text-foreground underline underline-offset-2 hover:opacity-80">
                Resend link
              </button>
            )
          ) : null}
          {onChangeEmail ? (
            <button type="button" onClick={onChangeEmail} className="text-muted-foreground underline underline-offset-2 hover:text-foreground">
              Use a different email
            </button>
          ) : null}
        </div>
      </div>
    );
  },
);
MagicLinkSentCard.displayName = "MagicLinkSentCard";
export { MagicLinkSentCard };
