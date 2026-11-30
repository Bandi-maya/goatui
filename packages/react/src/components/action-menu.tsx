"use client";

import * as React from "react";
import * as DM from "@radix-ui/react-dropdown-menu";
import { cn } from "../lib/utils";
import { Chevron } from "../lib/use-dismiss";
import { EntryBody, menuItemClass, menuSurfaceClass, type MenuEntry } from "../lib/menu-core";

export interface ActionMenuProps {
  /** The element that opens the menu. Rendered with asChild, so pass a button. */
  trigger: React.ReactElement;
  entries: readonly MenuEntry[];
  onSelect?: (id: string, entry: MenuEntry) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  align?: "start" | "center" | "end";
  side?: "top" | "right" | "bottom" | "left";
  /** Class for the floating panel. */
  contentClassName?: string;
}

const focus = "data-[highlighted]:bg-muted data-[highlighted]:outline-none";

function Entries({ entries, onSelect }: { entries: readonly MenuEntry[]; onSelect?: ActionMenuProps["onSelect"] }) {
  return (
    <>
      {entries.map((e, n) => {
        if (e.type === "separator") return <DM.Separator key={`s${n}`} className="-mx-1 my-1 h-px bg-border" />;
        if (e.type === "label")
          return (
            <DM.Label key={`l${n}`} className="px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {e.label}
            </DM.Label>
          );
        if (e.children?.length)
          return (
            <DM.Sub key={e.id ?? n}>
              <DM.SubTrigger disabled={e.disabled} className={cn(menuItemClass({ danger: e.danger }), focus, "data-[state=open]:bg-muted")}>
                <EntryBody e={e} />
                <Chevron dir="right" size={14} />
              </DM.SubTrigger>
              <DM.Portal>
                <DM.SubContent sideOffset={6} className={cn(menuSurfaceClass, "z-50 min-w-44")}>
                  <Entries entries={e.children} onSelect={onSelect} />
                </DM.SubContent>
              </DM.Portal>
            </DM.Sub>
          );
        if (e.checked !== undefined)
          return (
            <DM.CheckboxItem
              key={e.id ?? n}
              checked={e.checked}
              disabled={e.disabled}
              onCheckedChange={() => e.id !== undefined && onSelect?.(e.id, e)}
              className={cn(menuItemClass({ danger: e.danger }), focus)}
            >
              <EntryBody e={e} />
            </DM.CheckboxItem>
          );
        return (
          <DM.Item
            key={e.id ?? n}
            disabled={e.disabled}
            onSelect={() => e.id !== undefined && onSelect?.(e.id, e)}
            className={cn(menuItemClass({ danger: e.danger }), focus)}
          >
            <EntryBody e={e} />
          </DM.Item>
        );
      })}
    </>
  );
}

/** A button menu built from an `entries` array: items, checkable items, separators, labels and submenus. */
function ActionMenu({ trigger, entries, onSelect, open, defaultOpen, onOpenChange, align = "start", side = "bottom", contentClassName }: ActionMenuProps) {
  return (
    <DM.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <DM.Trigger asChild>{trigger}</DM.Trigger>
      <DM.Portal>
        <DM.Content align={align} side={side} sideOffset={6} className={cn(menuSurfaceClass, "z-50 min-w-52", contentClassName)}>
          <Entries entries={entries} onSelect={onSelect} />
        </DM.Content>
      </DM.Portal>
    </DM.Root>
  );
}
ActionMenu.displayName = "ActionMenu";

export { ActionMenu };
