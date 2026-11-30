"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export type ContactKind = "email" | "phone" | "web" | "location";
export interface ContactItem { id: string; kind: ContactKind; value: string }
export interface ContactDetailsRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  items: ContactItem[];
}

const PATHS: Record<ContactKind, string> = {
  email: "M3 6h18v12H3zM3 7l9 7 9-7",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  web: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  location: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 7.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
};
const KIND: Record<ContactKind, string> = { email: "Email", phone: "Phone", web: "Website", location: "Location" };

/** Contact line with an icon per item. The kind is also a hidden word. */
export const ContactDetailsRow = React.forwardRef<HTMLUListElement, ContactDetailsRowProps>(({ items, className, label, ...props }, ref) => (
  <ul ref={ref} aria-label={label ?? "Contact details"} className={cn("m-0 flex w-full max-w-lg list-none flex-wrap gap-x-4 gap-y-1.5 p-0", className)} {...(props as React.HTMLAttributes<HTMLUListElement>)}>
    {items.map((i) => <li key={i.id} className="inline-flex min-w-0 items-center gap-1.5 text-xs text-foreground"><svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={PATHS[i.kind]} /></svg><span className="sr-only">{KIND[i.kind]}: </span><span className="truncate">{i.value}</span></li>)}
  </ul>
));
ContactDetailsRow.displayName = "ContactDetailsRow";
