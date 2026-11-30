"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MegaShell, type MegaShellProps } from "../lib/mega-shell";

export type MegaMenuColumnsProps = Omit<MegaShellProps, "renderPanel" | "morph" | "panelClassName">;

/** Navbar whose panels list links in titled columns. */
const MegaMenuColumns = React.forwardRef<HTMLElement, MegaMenuColumnsProps>((props, ref) => (
  <MegaShell
    ref={ref}
    {...props}
    renderPanel={(menu, { select }) => (
      <div className="grid gap-6 p-5 sm:grid-cols-2 lg:grid-cols-3">
        {menu.columns.map((col) => (
          <section key={col.id} aria-label={col.title}>
            <h3 className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">{col.title}</h3>
            <ul className="flex flex-col">
              {col.links.map((l) => {
                const cls = cn("block rounded-md px-2 py-2 text-sm text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring");
                return (
                  <li key={l.id}>
                    {l.href ? <a href={l.href} onClick={() => select(l)} className={cls}>{l.label}</a> : <button type="button" onClick={() => select(l)} className={cn(cls, "w-full text-left")}>{l.label}</button>}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    )}
  />
));
MegaMenuColumns.displayName = "MegaMenuColumns";

export { MegaMenuColumns };
