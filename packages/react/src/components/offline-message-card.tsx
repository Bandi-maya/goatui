"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ClockIcon } from "../lib/icons";

export interface OfflineMessage {
  email: string;
  message: string;
}

export interface OfflineMessageCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  title?: string;
  backAt?: string;
  onSend?: (message: OfflineMessage) => void;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const OfflineMessageCard = React.forwardRef<HTMLDivElement, OfflineMessageCardProps>(
  (
    { className, title = "We're away right now", backAt = "back at 9:00 IST", onSend, ...props },
    ref
  ) => {
    const [email, setEmail] = React.useState("");
    const [message, setMessage] = React.useState("");
    const [error, setError] = React.useState<string | null>(null);
    const [sent, setSent] = React.useState(false);

    const send = () => {
      if (!EMAIL.test(email.trim())) {
        setError("Enter a valid email so we can reply");
        return;
      }
      if (!message.trim()) {
        setError("Write a short message");
        return;
      }
      setError(null);
      onSend?.({ email: email.trim(), message: message.trim() });
      setSent(true);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        {sent ? (
          <div className="py-3 text-center">
            <p className="font-serif text-lg text-foreground">Message sent</p>
            <p className="mt-1 text-sm text-muted-foreground">We&rsquo;ll reply to {email} when we&rsquo;re back.</p>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2">
              <ClockIcon className="h-4 w-4 text-warning" />
              <h3 className="font-serif text-lg text-foreground">{title}</h3>
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">Leave a message, we&rsquo;re {backAt}.</p>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="you@example.com"
              aria-label="Your email"
              className="mt-3 min-h-11 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              placeholder="How can we help?"
              aria-label="Your message"
              className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {error && (
              <p role="alert" className="mt-1.5 text-xs text-destructive">
                {error}
              </p>
            )}
            <button
              type="button"
              onClick={send}
              className="mt-3 min-h-11 w-full rounded-md bg-primary text-sm text-primary-foreground transition-opacity duration-150 hover:opacity-90"
            >
              Send message
            </button>
          </>
        )}
      </div>
    );
  }
);
OfflineMessageCard.displayName = "OfflineMessageCard";

export { OfflineMessageCard };
