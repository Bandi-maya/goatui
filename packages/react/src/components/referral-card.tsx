"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ReferralCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  /** Headline, e.g. "Give ₹150, get ₹150". */
  title: string;
  description?: string;
  link: string;
  /** Progress note shown before sending, e.g. "3 friends joined so far." */
  note?: string;
  inviteLabel?: string;
  invitedLabel?: string;
  invitedNote?: string;
  invited?: boolean;
  defaultInvited?: boolean;
  onInvitedChange?: (invited: boolean) => void;
  onCopy?: () => void;
}

/** A referral card with a copyable invite link and a send-invite action. */
const ReferralCard = React.forwardRef<HTMLDivElement, ReferralCardProps>(
  (
    {
      title,
      description,
      link,
      note,
      inviteLabel = "Send invite",
      invitedLabel = "Invite sent",
      invitedNote = "Your invite is on its way.",
      invited,
      defaultInvited = false,
      onInvitedChange,
      onCopy,
      className,
      ...props
    },
    ref
  ) => {
    const [copied, setCopied] = React.useState(false);
    const [inner, setInner] = React.useState(defaultInvited);
    const isInvited = invited ?? inner;
    const copy = () => {
      try {
        void navigator.clipboard?.writeText(link);
      } catch {
        /* optional */
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
      onCopy?.();
    };
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13" /><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" /><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5" /></svg>
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-foreground">{title}</h3>
            {description && <span className="text-[11px] text-muted-foreground">{description}</span>}
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1.5">
          <code className="flex h-11 min-w-0 flex-1 items-center truncate rounded-md border border-border bg-muted/40 px-2.5 font-mono text-[11px] text-foreground">{link}</code>
          <button
            type="button"
            aria-label={copied ? "Copied" : "Copy referral link"}
            onClick={copy}
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              copied ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            {copied ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
            )}
          </button>
        </div>
        <button
          type="button"
          disabled={isInvited}
          onClick={() => {
            if (invited === undefined) setInner(true);
            onInvitedChange?.(true);
          }}
          className="mt-2 flex h-11 w-full items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {isInvited ? invitedLabel : inviteLabel}
        </button>
        <p aria-live="polite" className="mt-2 text-[11px] text-muted-foreground">
          {isInvited ? invitedNote : copied ? "Link copied." : note}
        </p>
      </div>
    );
  }
);
ReferralCard.displayName = "ReferralCard";

export { ReferralCard };
