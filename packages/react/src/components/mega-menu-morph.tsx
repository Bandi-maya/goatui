"use client";

import * as React from "react";
import { MegaShell, type MegaShellProps } from "../lib/mega-shell";

export type MegaMenuMorphProps = Omit<MegaShellProps, "renderPanel" | "morph" | "panelClassName">;

/** One panel that resizes and crossfades as you move between triggers, instead of closing and reopening. */
const MegaMenuMorph = React.forwardRef<HTMLElement, MegaMenuMorphProps>((props, ref) => (
  <MegaShell
    ref={ref}
    {...props}
    morph
    renderPanel={(menu, { select }) => (
      <div className="flex flex-col gap-4 p-4">
        {menu.columns.map((col) => (
          <section key={col.id} aria-label={col.title}>
            <h3 className="mb-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground">{col.title}</h3>
            <ul className="grid gap-1 sm:grid-cols-2">
              {col.links.map((l) => {
                const cls = "block w-full rounded-md px-2.5 py-2 text-left text-sm text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
                return <li key={l.id}>{l.href ? <a href={l.href} onClick={() => select(l)} className={cls}>{l.label}</a> : <button type="button" onClick={() => select(l)} className={cls}>{l.label}</button>}</li>;
              })}
            </ul>
          </section>
        ))}
      </div>
    )}
  />
));
MegaMenuMorph.displayName = "MegaMenuMorph";

export { MegaMenuMorph };
