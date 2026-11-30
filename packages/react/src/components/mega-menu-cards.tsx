"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MegaShell, type MegaShellProps } from "../lib/mega-shell";

export type MegaMenuCardsProps = Omit<MegaShellProps, "renderPanel" | "morph" | "panelClassName">;

/** Navbar whose panels show every link as a card with an icon and description. */
const MegaMenuCards = React.forwardRef<HTMLElement, MegaMenuCardsProps>((props, ref) => (
  <MegaShell
    ref={ref}
    {...props}
    renderPanel={(menu, { select }) => (
      <ul className="grid gap-2 p-3 sm:grid-cols-2">
        {menu.columns.flatMap((c) => c.links).map((l) => {
          const cls = "flex h-full w-full items-start gap-3 rounded-md border border-border bg-background p-3 text-left transition-[border-color,transform] duration-150 hover:border-primary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
          const inner = (
            <>
              {l.icon && <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted text-foreground [&>svg]:h-4 [&>svg]:w-4">{l.icon}</span>}
              <span className="min-w-0">
                <span className="block text-sm font-medium text-foreground">{l.label}</span>
                {l.description && <span className={cn("mt-0.5 block text-xs text-muted-foreground")}>{l.description}</span>}
              </span>
            </>
          );
          return <li key={l.id}>{l.href ? <a href={l.href} onClick={() => select(l)} className={cls}>{inner}</a> : <button type="button" onClick={() => select(l)} className={cls}>{inner}</button>}</li>;
        })}
      </ul>
    )}
  />
));
MegaMenuCards.displayName = "MegaMenuCards";

export { MegaMenuCards };
