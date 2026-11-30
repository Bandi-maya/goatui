"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface SignaturePreviewCardProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  name: string;
  role?: string;
  company?: string;
  phone?: string;
  email?: string;
  website?: string;
  avatarSrc?: string;
  onEdit?: () => void;
}

/** Preview of an email signature as it will appear under a message. */
export const SignaturePreviewCard = React.forwardRef<HTMLDivElement, SignaturePreviewCardProps>(({ name, role, company, phone, email, website, avatarSrc, onEdit, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border grid w-full max-w-sm gap-2 rounded-xl border border-border bg-card p-4", className)} {...props}>
    <span className="text-xs text-muted-foreground">{label ?? "Signature preview"}</span>
    <div className="flex items-start gap-3 border-t border-border pt-3">
      {avatarSrc && <img src={avatarSrc} alt="" className="h-12 w-12 shrink-0 rounded-full object-cover" />}
      <div className="w-0 min-w-0 flex-1 overflow-hidden text-xs text-foreground">
        <p className="m-0 truncate text-sm font-bold">{name}</p>
        {(role || company) && <p className="m-0 truncate text-muted-foreground">{[role, company].filter(Boolean).join(", ")}</p>}
        {phone && <p className="m-0 truncate tabular-nums">{phone}</p>}
        {email && <p className="m-0 truncate text-primary">{email}</p>}
        {website && <p className="m-0 truncate text-primary">{website}</p>}
      </div>
    </div>
    {onEdit && <button type="button" onClick={onEdit} className="box-border h-8 shrink-0 appearance-none rounded-lg border border-border bg-transparent px-3 text-xs font-semibold text-foreground transition-transform hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring w-fit">Edit signature</button>}
  </div>
));
SignaturePreviewCard.displayName = "SignaturePreviewCard";
