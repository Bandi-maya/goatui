"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ContactSectionProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSubmit"> {
  title?: string;
  onSend?: (msg: { name: string; email: string; message: string }) => void;
  submitLabel?: string;
}

const inputCls = cn(
  "mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground",
  FOCUS_RING
);

/** Migration of gallery contact-1 (goat-blocks): simple contact form card. Blue accent converted to primary token. */
export const ContactSection = React.forwardRef<HTMLElement, ContactSectionProps>(function ContactSection(
  { className, title, onSend, submitLabel = "Send Message", ...props }, ref
) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [done, setDone] = React.useState(false);

  return (
    <section ref={ref} className={cn("w-full", className)} {...props}>
      <form
        className="mx-auto max-w-md space-y-4 rounded-lg border border-border bg-muted p-6"
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim() || !email.trim() || !message.trim()) return;
          onSend?.({ name: name.trim(), email: email.trim(), message: message.trim() });
          setDone(true);
        }}
      >
        {title && <h2 className="text-lg font-semibold text-foreground">{title}</h2>}
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-foreground">Name</label>
          <input type="text" id="contact-name" required autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-foreground">Email</label>
          <input type="email" id="contact-email" required autoComplete="email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} />
        </div>
        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-foreground">Message</label>
          <textarea id="contact-message" rows={4} required placeholder="Your message" value={message} onChange={(e) => setMessage(e.target.value)} className={cn(inputCls, "resize-none")} />
        </div>
        <button type="submit" className={cn("block w-full rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
          {submitLabel}
        </button>
        {done && <p role="status" className="text-center text-sm font-medium text-success">Message sent. We'll get back to you soon.</p>}
      </form>
    </section>
  );
});
