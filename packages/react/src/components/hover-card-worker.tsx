"use client";

import * as React from "react";
import * as Popover from "@radix-ui/react-popover";
import { cn } from "../lib/utils";

export interface HoverCardPropsWorker {
  /** The element that opens the card. Rendered with asChild, so pass a link or button. */
  trigger: React.ReactElement;
  /** Rich content: profile, map preview, link preview. */
  children: React.ReactNode;
  openDelay?: number;
  closeDelay?: number;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/**
 * A rich card that opens on hover or keyboard focus, with delays so it does not flash.
 * It never traps focus. Touch users open it with a tap.
 */
function HoverCardWorker({ trigger, children, openDelay = 300, closeDelay = 150, side = "bottom", align = "center", open, defaultOpen, onOpenChange, className }: HoverCardPropsWorker) {
  const [inner, setInner] = React.useState(!!defaultOpen);
  const isOpen = open ?? inner;
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const set = React.useCallback(
    (v: boolean) => {
      if (open === undefined) setInner(v);
      onOpenChange?.(v);
    },
    [open, onOpenChange]
  );
  const schedule = (v: boolean) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => set(v), v ? openDelay : closeDelay);
  };
  React.useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <Popover.Root open={isOpen} onOpenChange={set}>
      <Popover.Trigger asChild onMouseEnter={() => schedule(true)} onMouseLeave={() => schedule(false)} onFocus={() => schedule(true)} onBlur={() => schedule(false)}>
        {trigger}
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          side={side}
          align={align}
          sideOffset={8}
          onOpenAutoFocus={(e) => e.preventDefault()}
          onMouseEnter={() => clearTimeout(timer.current)}
          onMouseLeave={() => schedule(false)}
          className={cn("z-50 w-72 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-xl outline-none", className)}
        >
          {children}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
HoverCardWorker.displayName = "HoverCardWorker";

export { HoverCardWorker };
