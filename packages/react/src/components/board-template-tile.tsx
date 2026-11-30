"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type TemplateLayout = "columns" | "grid" | "timeline" | "blank";
export interface BoardTemplateTileProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSelect"> {
  name: string;
  description?: string;
  layout?: TemplateLayout;
  selected?: boolean;
  /** Called when the tile is chosen. */
  onChoose?: () => void;
}

const bar = "rounded-sm bg-muted-foreground/30";
function Preview({ layout }: { layout: TemplateLayout }) {
  if (layout === "columns") return <div className="flex h-full gap-1.5 p-2">{[3, 2, 4].map((n, i) => <div key={i} className="flex flex-1 flex-col gap-1"><span className="h-1.5 rounded-sm bg-foreground/40" />{Array.from({ length: n }, (_, j) => <span key={j} className={cn(bar, "h-3")} />)}</div>)}</div>;
  if (layout === "grid") return <div className="grid h-full grid-cols-3 grid-rows-2 gap-1.5 p-2">{Array.from({ length: 6 }, (_, i) => <span key={i} className={cn(bar, "rounded-md")} />)}</div>;
  if (layout === "timeline") return <div className="flex h-full flex-col justify-center gap-2 p-3"><span className="h-0.5 rounded-full bg-foreground/40" /><span className="flex justify-between">{[0, 1, 2, 3].map((i) => <span key={i} className="h-3 w-5 rounded-sm bg-muted-foreground/30" />)}</span></div>;
  return <div className="h-full p-2"><span className="block h-full rounded-md border border-dashed border-muted-foreground/40" /></div>;
}

/** A board template tile with a drawn layout preview, a name and a short description. Pressing it chooses the template and the chosen tile is fully rounded with a filled outline. */
const BoardTemplateTile = React.forwardRef<HTMLElement, BoardTemplateTileProps>(({ name, description, layout = "blank", selected, onChoose, className, ...props }, ref) => (
  <article ref={ref} className={cn("w-44 max-w-full", className)} {...props}>
    <button type="button" aria-pressed={selected} onClick={onChoose} className={cn("flex w-full flex-col gap-2 rounded-3xl border bg-card p-2 text-left transition-[background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted", selected ? "border-foreground ring-1 ring-foreground" : "border-border")}>
      <span aria-hidden className="block h-24 w-full overflow-hidden rounded-2xl bg-muted/60"><Preview layout={layout} /></span>
      <span className="px-2 pb-1"><span className="block text-sm font-semibold text-foreground">{name}</span>{description && <span className="block text-xs text-muted-foreground">{description}</span>}</span>
    </button>
  </article>
));
BoardTemplateTile.displayName = "BoardTemplateTile";
export { BoardTemplateTile };
