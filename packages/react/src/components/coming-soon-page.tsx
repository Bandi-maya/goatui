"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ComingSoonPageProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSubmit"> {
  title?: string;
  message?: string;
  /** Notify-me email capture; omit to hide the form. */
  onNotify?: (email: string) => void;
  inputPlaceholder?: string;
  buttonLabel?: string;
}

/** Migration of gallery coming-soon-1 (goat-blocks) with email capture. Blue accent converted to primary token. */
export const ComingSoonPage = React.forwardRef<HTMLDivElement, ComingSoonPageProps>(function ComingSoonPage(
  { className, title = "Coming soon", message = "We're building something new. Leave your email and we'll let you know when it's ready.", onNotify, inputPlaceholder = "you@example.com", buttonLabel = "Notify me", ...props }, ref
) {
  const [email, setEmail] = React.useState("");
  const [done, setDone] = React.useState(false);

  return (
    <div ref={ref} className={cn("flex min-h-[420px] w-full flex-col items-center justify-center px-6 text-center", className)} {...props}>
      <span className="rounded-full border border-border px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">Coming soon</span>
      <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{title}</h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">{message}</p>
      {onNotify && !done && (
        <form
          className="mt-6 flex w-full max-w-sm items-center gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!email.trim()) return;
            onNotify(email.trim());
            setDone(true);
          }}
        >
          <label htmlFor="coming-soon-email" className="sr-only">Email address</label>
          <input
            id="coming-soon-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={inputPlaceholder}
            className={cn("min-w-0 flex-1 rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground", FOCUS_RING)}
          />
          <button type="submit" className={cn("shrink-0 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
            {buttonLabel}
          </button>
        </form>
      )}
      {done && <p className="mt-6 text-sm font-medium text-success">Thanks! We'll be in touch.</p>}
    </div>
  );
});
