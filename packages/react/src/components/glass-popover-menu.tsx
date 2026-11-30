"use client";

import * as React from "react";
import * as Menu from "@radix-ui/react-dropdown-menu";
import { GlassPanel } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassMenuItem {
  id: string;
  label: string;
  /** Shortcut hint shown at the right. */
  hint?: string;
  danger?: boolean;
  onSelect?: () => void;
}

export interface GlassPopoverMenuProps {
  /** Button label. */
  label: string;
  items: readonly GlassMenuItem[];
  align?: "start" | "center" | "end";
  className?: string;
}

const MENU_ITEM_H = 44;

/** Button that opens a menu drawn as a liquid glass lens. Arrow keys, typeahead and Escape come from Radix. */
function GlassPopoverMenu({ label, items, align = "start", className }: GlassPopoverMenuProps) {
  return (
    <Menu.Root>
      <Menu.Trigger
        className={cn(
          "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground transition-[transform,background-color] hover:bg-muted active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className
        )}
      >
        {label}
        <svg viewBox="0 0 10 10" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M2.5 3.5 5 6l2.5-2.5" /></svg>
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Content align={align} sideOffset={6} className="z-50 w-56 outline-none">
          <GlassPanel height={items.length * MENU_ITEM_H + 40} radius={16} inset={4}>
            <div className="w-full text-left text-white">
              {items.map((m) => (
                <Menu.Item
                  key={m.id}
                  onSelect={m.onSelect}
                  className={cn(
                    "flex min-h-11 cursor-pointer items-center justify-between rounded-lg px-3 text-sm outline-none transition-colors data-[highlighted]:bg-white/15",
                    m.danger && "text-white/90 underline decoration-dotted underline-offset-4"
                  )}
                >
                  {m.label}
                  {m.hint && <kbd className="text-xs text-white/70">{m.hint}</kbd>}
                </Menu.Item>
              ))}
            </div>
          </GlassPanel>
        </Menu.Content>
      </Menu.Portal>
    </Menu.Root>
  );
}

export { GlassPopoverMenu };
