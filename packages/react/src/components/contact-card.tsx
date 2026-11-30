"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MailIcon } from "../lib/icons";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ContactCardProps extends Omit<LoaderBaseProps, "children" | "title"> {
  name: string;
  title?: string;
  company?: string;
  email?: string;
  phone?: string;
  /** Short tags such as "Decision maker". */
  tags?: string[];
  onEmail?: () => void;
  onCall?: () => void;
}

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("");
}

/** Contact card with initials, role, tags and call and email actions. */
export const ContactCard = React.forwardRef<HTMLDivElement, ContactCardProps>(({ name, title, company, email, phone, tags = [], onEmail, onCall, className, label, ...props }, ref) => (
  <article ref={ref} aria-label={label ?? name} className={cn("box-border w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary/15 text-sm font-semibold text-primary">{initials(name)}</span>
      <div className="grid min-w-0 gap-0.5">
        <h3 className="m-0 truncate text-sm font-semibold text-foreground">{name}</h3>
        {(title || company) && <p className="m-0 truncate text-xs text-muted-foreground">{[title, company].filter(Boolean).join(" at ")}</p>}
      </div>
    </div>
    {(email || phone) && (
      <dl className="m-0 mt-3 grid gap-1 text-xs">
        {email && <div className="flex gap-2"><dt className="w-10 text-muted-foreground">Email</dt><dd className="m-0 min-w-0 truncate text-foreground">{email}</dd></div>}
        {phone && <div className="flex gap-2"><dt className="w-10 text-muted-foreground">Phone</dt><dd className="m-0 truncate text-foreground">{phone}</dd></div>}
      </dl>
    )}
    {tags.length > 0 && (
      <ul className="m-0 mt-3 flex list-none flex-wrap gap-1.5 p-0">
        {tags.map((t) => (<li key={t} className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">{t}</li>))}
      </ul>
    )}
    {(onEmail || onCall) && (
      <div className="mt-3 flex gap-2">
        {onEmail && <button type="button" onClick={onEmail} className="inline-flex h-8 appearance-none items-center gap-1.5 rounded-lg border border-border bg-transparent px-3 text-xs font-semibold text-foreground transition-transform active:scale-95 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100"><MailIcon className="h-3.5 w-3.5" />Email</button>}
        {onCall && <button type="button" onClick={onCall} className="inline-flex h-8 appearance-none items-center rounded-lg border-0 bg-primary px-3 text-xs font-semibold text-primary-foreground transition-transform active:scale-95 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:active:scale-100">Call</button>}
      </div>
    )}
  </article>
));
ContactCard.displayName = "ContactCard";
