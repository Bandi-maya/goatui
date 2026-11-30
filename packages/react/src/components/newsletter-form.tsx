"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { Input } from "./input";

export interface NewsletterFormProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  /** Called with a valid email. Return a promise to show the loading state; reject to show the error. */
  onSubmit?: (email: string) => void | Promise<void>;
  buttonLabel?: string;
  placeholder?: string;
  successMessage?: string;
  errorMessage?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Email capture with built-in validation, loading and success states. */
const NewsletterForm = React.forwardRef<HTMLFormElement, NewsletterFormProps>(
  ({ onSubmit, buttonLabel = "Subscribe", placeholder = "you@example.com", successMessage = "Thanks, you are on the list.", errorMessage = "Something went wrong. Try again.", className, ...props }, ref) => {
    const [email, setEmail] = React.useState("");
    const [state, setState] = React.useState<"idle" | "invalid" | "loading" | "done" | "error">("idle");
    const id = React.useId();
    const submit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!EMAIL.test(email.trim())) return setState("invalid");
      setState("loading");
      try {
        await onSubmit?.(email.trim());
        setState("done");
      } catch {
        setState("error");
      }
    };
    const msg = state === "invalid" ? "Enter a valid email address." : state === "error" ? errorMessage : state === "done" ? successMessage : "";
    return (
      <form ref={ref} noValidate onSubmit={submit} className={cn("w-full max-w-sm", className)} {...props}>
        <div className="flex gap-2">
          <Input
            type="email"
            aria-label="Email"
            aria-describedby={msg ? `${id}-msg` : undefined}
            hasError={state === "invalid" || state === "error"}
            value={email}
            placeholder={placeholder}
            onChange={(e) => {
              setEmail(e.target.value);
              if (state !== "loading") setState("idle");
            }}
          />
          <Button type="submit" loading={state === "loading"}>{buttonLabel}</Button>
        </div>
        <p id={`${id}-msg`} role={state === "done" ? "status" : undefined} className={cn("mt-1.5 min-h-4 text-xs", state === "done" ? "text-success" : "text-destructive")}>{msg}</p>
      </form>
    );
  }
);
NewsletterForm.displayName = "NewsletterForm";

export { NewsletterForm };
