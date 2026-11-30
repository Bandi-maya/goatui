"use client";

import * as React from "react";
import { ModalShell, useControllable } from "../lib/modal-core";
import { cn } from "../lib/utils";

export interface FullScreenMenuItem {
  id: string;
  label: string;
  href?: string;
}

export interface FullScreenMenuProps {
  items: readonly FullScreenMenuItem[];
  onSelect?: (id: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  trigger?: React.ReactElement<{ onClick?: React.MouseEventHandler }>;
  /** Footer content, for example social links. */
  footer?: React.ReactNode;
  className?: string;
}

/** A full-screen navigation overlay with large links. The links are numbered, and focus stays inside until it closes. */
function FullScreenMenu({ items, onSelect, open, defaultOpen, onOpenChange, title = "Menu", trigger, footer, className }: FullScreenMenuProps) {
  const [isOpen, set] = useControllable(open, defaultOpen, onOpenChange);
  return (
    <>
      {trigger && React.cloneElement(trigger, { onClick: (e) => (trigger.props.onClick?.(e), set(true)) })}
      <ModalShell open={isOpen} onOpenChange={set} fullScreen title={title} hideTitle className={cn("justify-center px-8", className)}>
        <nav aria-label={title} className="mx-auto w-full max-w-2xl">
          <ol className="space-y-2">
            {items.map((it, i) => (
              <li key={it.id}>
                <a
                  href={it.href ?? "#"}
                  onClick={(e) => {
                    if (!it.href) e.preventDefault();
                    onSelect?.(it.id);
                    set(false);
                  }}
                  className="group flex items-baseline gap-4 rounded-lg py-1 text-4xl font-semibold tracking-tight transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-5xl"
                >
                  <span aria-hidden className="text-sm font-normal text-muted-foreground tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  {it.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        {footer && <div className="mx-auto mt-10 w-full max-w-2xl text-sm text-muted-foreground">{footer}</div>}
      </ModalShell>
    </>
  );
}
FullScreenMenu.displayName = "FullScreenMenu";

export { FullScreenMenu };
