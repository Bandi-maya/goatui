"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FileIcon, CheckIcon } from "../lib/icons";

export interface ChatTranscriptCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  messageCount?: number;
  title?: string;
  subtitle?: string;
  onSend?: (email: string) => void;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ChatTranscriptCard = React.forwardRef<HTMLDivElement, ChatTranscriptCardProps>(
  (
    { className, messageCount = 14, title = "Chat transcript", subtitle = "This conversation", onSend, ...props },
    ref
  ) => {
    const [email, setEmail] = React.useState("");
    const [error, setError] = React.useState<string | null>(null);
    const [sent, setSent] = React.useState(false);

    const send = () => {
      if (!EMAIL.test(email.trim())) {
        setError("Enter a valid email");
        return;
      }
      setError(null);
      onSend?.(email.trim());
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
        <div className="flex items-center gap-2">
          <FileIcon className="h-4 w-4 text-muted-foreground" />
          <div>
            <h3 className="font-serif text-lg leading-tight text-foreground">{title}</h3>
            <p className="text-xs text-muted-foreground">
              {subtitle} · {messageCount} messages
            </p>
          </div>
        </div>
        {sent ? (
          <p className="mt-3 flex items-center gap-1.5 text-sm text-success">
            <CheckIcon className="h-4 w-4" />
            Transcript sent to {email}
          </p>
        ) : (
          <>
            <div className="mt-3 flex gap-2">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                type="email"
                placeholder="you@example.com"
                aria-label="Email for transcript"
                className="min-h-11 min-w-0 flex-1 rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <button
                type="button"
                onClick={send}
                className="min-h-11 rounded-md bg-primary px-3 text-sm text-primary-foreground transition-opacity duration-150 hover:opacity-90"
              >
                Email it
              </button>
            </div>
            {error && (
              <p role="alert" className="mt-1.5 text-xs text-destructive">
                {error}
              </p>
            )}
          </>
        )}
      </div>
    );
  }
);
ChatTranscriptCard.displayName = "ChatTranscriptCard";

export { ChatTranscriptCard };
