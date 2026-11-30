"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Drawer } from "./drawer";

export interface ActionSheetAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  destructive?: boolean;
  disabled?: boolean;
}

export interface ActionSheetProps {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  actions: readonly ActionSheetAction[];
  /** Called with the chosen action. The sheet closes afterwards. */
  onSelect: (action: ActionSheetAction) => void;
  cancelLabel?: string;
  trigger?: React.ReactElement<{ onClick?: React.MouseEventHandler }>;
}

/** A bottom action sheet: a short list of actions with a Cancel row. Swipe down, Escape or Cancel closes it. */
function ActionSheet({ open, defaultOpen, onOpenChange, title, description, actions, onSelect, cancelLabel = "Cancel", trigger }: ActionSheetProps) {
  const [inner, setInner] = React.useState(!!defaultOpen);
  const controlled = open !== undefined;
  const isOpen = controlled ? open : inner;
  const set = (v: boolean) => (controlled || setInner(v), onOpenChange?.(v));
  return (
    <Drawer side="bottom" open={isOpen} onOpenChange={set} title={title} description={description} trigger={trigger}>
      <ul className="flex flex-col gap-1">
        {actions.map((a) => (
          <li key={a.id}>
            <button
              type="button"
              disabled={a.disabled}
              onClick={() => (onSelect(a), set(false))}
              className={cn("flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-left text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50", a.destructive && "text-destructive")}
            >
              {a.icon && <span aria-hidden>{a.icon}</span>}
              {a.label}
            </button>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => set(false)} className="mt-3 min-h-11 w-full cursor-pointer rounded-lg border border-border text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {cancelLabel}
      </button>
    </Drawer>
  );
}
ActionSheet.displayName = "ActionSheet";

export { ActionSheet };
