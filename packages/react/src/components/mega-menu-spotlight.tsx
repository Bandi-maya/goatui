"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { MegaShell, type MegaShellProps } from "../lib/mega-shell";
import type { MegaLink, MegaMenuEntry } from "./mega-types";

export type MegaMenuSpotlightProps = Omit<MegaShellProps, "renderPanel" | "morph" | "panelClassName">;

function SpotlightPanel({ menu, select }: { menu: MegaMenuEntry; select: (l: MegaLink) => void }) {
  const links = menu.columns.flatMap((c) => c.links);
  const [id, setId] = React.useState(links[0]?.id);
  const hot = links.find((l) => l.id === id) ?? links[0];
  return (
    <div className="flex flex-col sm:flex-row">
      <ul className="flex flex-col gap-0.5 p-2 sm:w-56 sm:shrink-0">
        {links.map((l) => {
          const cls = cn("block h-10 w-full rounded-md px-3 text-left text-sm leading-10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", l.id === hot?.id ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:text-foreground");
          return (
            <li key={l.id}>
              {l.href ? <a href={l.href} onMouseEnter={() => setId(l.id)} onFocus={() => setId(l.id)} onClick={() => select(l)} className={cls}>{l.label}</a> : <button type="button" onMouseEnter={() => setId(l.id)} onFocus={() => setId(l.id)} onClick={() => select(l)} className={cls}>{l.label}</button>}
            </li>
          );
        })}
      </ul>
      <div aria-live="polite" className="m-2 flex min-h-32 flex-1 flex-col justify-center rounded-md bg-muted p-4 sm:ml-0">
        {hot?.preview ?? (
          <>
            <p className="text-sm font-medium text-foreground">{hot?.label}</p>
            {hot?.description && <p className="mt-1 text-sm text-muted-foreground">{hot.description}</p>}
          </>
        )}
      </div>
    </div>
  );
}

/** Navbar whose panels pair a link list with a spotlight area that previews the link under the pointer or focus. */
const MegaMenuSpotlight = React.forwardRef<HTMLElement, MegaMenuSpotlightProps>((props, ref) => (
  <MegaShell ref={ref} {...props} renderPanel={(menu, { select }) => <SpotlightPanel key={menu.id} menu={menu} select={select} />} />
));
MegaMenuSpotlight.displayName = "MegaMenuSpotlight";

export { MegaMenuSpotlight };
