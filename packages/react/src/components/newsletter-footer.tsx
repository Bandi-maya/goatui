"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { FooterLinkCols, IconCheck, IconMail, IconSpinner, useMotionOk, type FooterColumn } from "../lib/sections";
import { cn } from "../lib/utils";

export interface NewsletterFooterProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSubmit"> {
  "aria-label": string;
  heading?: string;
  columns?: FooterColumn[];
  submitLabel?: string;
  privacyNote?: string;
  errorMessage?: string;
  successMessage?: string;
  /** Called with the validated address; may return a promise. */
  onSubscribe?: (email: string) => void | Promise<void>;
}

type St = "idle" | "error" | "busy" | "done";

/** Newsletter footer with validation, an error shake and a busy-to-subscribed morph. */
const NewsletterFooter = React.forwardRef<HTMLElement, NewsletterFooterProps>(
  (
    {
      className,
      "aria-label": ariaLabel,
      heading,
      columns = [],
      submitLabel = "Subscribe",
      privacyNote = "Unsubscribe any time.",
      errorMessage = "Enter a valid email like name@site.com.",
      successMessage = "You are in. Check your inbox to confirm.",
      onSubscribe,
      ...props
    },
    ref
  ) => {
    const ok = useMotionOk();
    const [email, setEmail] = React.useState("");
    const [st, setSt] = React.useState<St>("idle");
    const id = React.useId();
    const submit = (e: React.FormEvent) => {
      e.preventDefault();
      if (st === "busy" || st === "done") return;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setSt("error");
        return;
      }
      setSt("busy");
      Promise.resolve()
        .then(() => onSubscribe?.(email))
        .then(() => setSt("done"))
        .catch(() => setSt("error"));
    };
    const message = st === "error" ? errorMessage : st === "done" ? successMessage : privacyNote;
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 sm:items-start">
            <div>
              {heading && <h2 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{heading}</h2>}
              <form onSubmit={submit} noValidate className="mt-4">
                <label htmlFor={id} className="sr-only">
                  Email address
                </label>
                <motion.div
                  animate={st === "error" && ok ? { x: [0, -10, 10, -6, 6, 0] } : { x: 0 }}
                  transition={{ duration: 0.4 }}
                  className={cn(
                    "flex min-h-11 items-center gap-2 rounded-xl border bg-card px-3",
                    st === "error" ? "border-destructive" : "border-border"
                  )}
                >
                  <IconMail size={16} className="shrink-0 text-muted-foreground" />
                  <input
                    id={id}
                    type="email"
                    placeholder="you@studio.com"
                    value={email}
                    disabled={st === "done"}
                    aria-invalid={st === "error"}
                    aria-describedby={`${id}-m`}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (st === "error") setSt("idle");
                    }}
                    className="h-11 min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={st === "busy" || st === "done"}
                    className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-70"
                  >
                    {st === "done" ? <IconCheck size={16} aria-label="Subscribed" /> : st === "busy" ? <IconSpinner size={16} className="animate-spin motion-reduce:animate-none" aria-label="Sending" /> : submitLabel}
                  </button>
                </motion.div>
                <p id={`${id}-m`} role="status" className={cn("mt-2 text-xs", st === "error" ? "text-destructive" : "text-muted-foreground")}>
                  {message}
                </p>
              </form>
            </div>
            <FooterLinkCols columns={columns} />
          </div>
        </div>
      </section>
    );
  }
);
NewsletterFooter.displayName = "NewsletterFooter";

export { NewsletterFooter };
