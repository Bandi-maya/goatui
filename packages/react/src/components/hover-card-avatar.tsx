"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { HoverPanel } from "../lib/overlay-utils";

export interface HoverCardAvatarProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  name: string;
  role?: string;
  initials?: string;
  status?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** An avatar that reveals a small name card on hover or focus. */
const HoverCardAvatar = React.forwardRef<HTMLSpanElement, HoverCardAvatarProps>(({ name, role, initials, status, open, onOpenChange, className, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex", className)} {...props}>
    <HoverPanel
      role="group"
      label={name}
      open={open}
      onOpenChange={onOpenChange}
      trigger={
        <button type="button" aria-label={name} className="grid size-11 place-items-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {initials ?? name.slice(0, 2).toUpperCase()}
        </button>
      }
      panelClassName="pointer-events-none w-48 rounded-xl border border-border bg-popover p-3 text-popover-foreground shadow-lg"
      panel={
        <>
          <strong className="block text-sm">{name}</strong>
          {role ? <span className="block text-xs text-muted-foreground">{role}</span> : null}
          {status ? <span className="mt-1 block text-xs text-success">{status}</span> : null}
        </>
      }
    />
  </span>
));
HoverCardAvatar.displayName = "HoverCardAvatar";

export { HoverCardAvatar };
