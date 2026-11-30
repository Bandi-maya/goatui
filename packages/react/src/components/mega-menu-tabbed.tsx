"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MegaShell, type MegaShellProps } from "../lib/mega-shell";
import type { MegaMenuEntry, MegaLink } from "./mega-types";

export type MegaMenuTabbedProps = Omit<MegaShellProps, "renderPanel" | "morph" | "panelClassName">;

function TabbedPanel({ menu, select }: { menu: MegaMenuEntry; select: (l: MegaLink) => void }) {
  const [tab, setTab] = React.useState(menu.columns[0]?.id);
  const col = menu.columns.find((c) => c.id === tab) ?? menu.columns[0];
  return (
    <div className="flex min-h-48 flex-col sm:flex-row">
      <div role="tablist" aria-orientation="vertical" className="flex shrink-0 gap-1 overflow-x-auto border-b border-border p-2 sm:w-44 sm:flex-col sm:border-b-0 sm:border-r">
        {menu.columns.map((c) => (
          <button key={c.id} role="tab" type="button" aria-selected={c.id === col?.id} onClick={() => setTab(c.id)} onMouseEnter={() => setTab(c.id)} className={cn("h-10 shrink-0 rounded-md px-3 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", c.id === col?.id ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:text-foreground")}>
            {c.title}
          </button>
        ))}
      </div>
      <ul role="tabpanel" className="grid flex-1 content-start gap-1 p-3 sm:grid-cols-2">
        {col?.links.map((l) => {
          const cls = "block h-full w-full rounded-md p-2.5 text-left transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
          const inner = (<><span className="block text-sm font-medium text-foreground">{l.label}</span>{l.description && <span className="mt-0.5 block text-xs text-muted-foreground">{l.description}</span>}</>);
          return <li key={l.id}>{l.href ? <a href={l.href} onClick={() => select(l)} className={cls}>{inner}</a> : <button type="button" onClick={() => select(l)} className={cls}>{inner}</button>}</li>;
        })}
      </ul>
    </div>
  );
}

/** Navbar whose panels have vertical tabs on the left, one per column, and that column's links on the right. */
const MegaMenuTabbed = React.forwardRef<HTMLElement, MegaMenuTabbedProps>((props, ref) => (
  <MegaShell ref={ref} {...props} renderPanel={(menu, { select }) => <TabbedPanel key={menu.id} menu={menu} select={select} />} />
));
MegaMenuTabbed.displayName = "MegaMenuTabbed";

export { MegaMenuTabbed };
