"use client";

import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { cn } from "../lib/utils";

export interface HoverCardProps {
  /** The element that reveals the card. Rendered as-is (asChild). */
  children: React.ReactElement;
  content: React.ReactNode;
  openDelay?: number;
  closeDelay?: number;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  className?: string;
}

/** Preview card on hover or keyboard focus. Click still toggles it, so touch users can open it. */
function HoverCard({ children, content, openDelay = 150, closeDelay = 120, side = "bottom", align = "center", className }: HoverCardProps) {
  const [open, setOpen] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const schedule = (v: boolean, ms: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(v), ms);
  };
  React.useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger
        asChild
        onPointerEnter={(e: React.PointerEvent) => e.pointerType === "mouse" && schedule(true, openDelay)}
        onPointerLeave={() => schedule(false, closeDelay)}
        onFocus={() => schedule(true, 0)}
      >
        {children}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          side={side}
          align={align}
          sideOffset={8}
          onOpenAutoFocus={(e) => e.preventDefault()}
          onPointerEnter={() => clearTimeout(timer.current)}
          onPointerLeave={() => schedule(false, closeDelay)}
          className={cn("z-50 w-64 rounded-xl border border-border bg-popover p-4 text-xs text-popover-foreground shadow-md outline-none", className)}
        >
          {content}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

export { HoverCard };
