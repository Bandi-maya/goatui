"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ContactSection, type ContactSectionProps } from "./contact-section";

export interface ContactChannel {
  label: string;
  value: React.ReactNode;
  href?: string;
}

export interface ContactSplitSectionProps extends Omit<ContactSectionProps, "title"> {
  title?: string;
  description?: string;
  channels?: ContactChannel[];
}

/** Split contact section: info channels beside the contact form. */
export const ContactSplitSection = React.forwardRef<HTMLElement, ContactSplitSectionProps>(function ContactSplitSection(
  { className, title = "Get in touch", description, channels = [], onSend, submitLabel, ...props }, ref
) {
  return (
    <section ref={ref} className={cn("w-full", className)} {...props}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">{title}</h2>
          {description && <p className="mt-4 text-pretty text-muted-foreground">{description}</p>}
          {channels.length > 0 && (
            <dl className="mt-8 space-y-4">
              {channels.map((c) => (
                <div key={c.label}>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{c.label}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-foreground">
                    {c.href ? <a href={c.href} className="underline-offset-2 hover:underline">{c.value}</a> : c.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <ContactSection onSend={onSend} submitLabel={submitLabel} />
      </div>
    </section>
  );
});
