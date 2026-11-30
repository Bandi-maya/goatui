"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface PortfolioProjectTileProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  name: string;
  description?: string;
  /** Cover image url. */
  src?: string;
  tech?: string[];
  /** Makes the tile a button. */
  onOpen?: () => void;
}

/** Project tile with a cover, short text and tech chips. */
export const PortfolioProjectTile = React.forwardRef<HTMLElement, PortfolioProjectTileProps>(({ name, description, src, tech, onOpen, className, label, ...props }, ref) => {
  const body = (
    <>
      <span className="block aspect-[16/9] w-full overflow-hidden rounded-lg bg-muted">{src && <img src={src} alt="" className="h-full w-full object-cover" />}</span>
      <span className="block text-sm font-bold text-foreground">{name}</span>
      {description && <span className="block text-xs text-muted-foreground">{description}</span>}
      {tech && tech.length > 0 && <span className="flex flex-wrap gap-1">{tech.map((t) => <span key={t} className="rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-semibold text-foreground">{t}</span>)}</span>}
    </>
  );
  const cls = cn("box-border grid w-full max-w-xs gap-2 rounded-xl border border-border bg-card p-3 text-left", className);
  return onOpen
    ? <button ref={ref as React.Ref<HTMLButtonElement>} type="button" onClick={onOpen} aria-label={label ?? `Open project ${name}`} className={cn(cls, "appearance-none transition-transform hover:bg-muted active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>{body}</button>
    : <div ref={ref as React.Ref<HTMLDivElement>} className={cls} {...props}>{body}</div>;
});
PortfolioProjectTile.displayName = "PortfolioProjectTile";
