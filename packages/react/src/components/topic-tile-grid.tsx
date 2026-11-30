import * as React from "react";
import { cn } from "../lib/utils";

export interface TopicTile { id: string; label: string; description?: string; count?: number }
export interface TopicTileGridProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "onSelect"> {
  topics: TopicTile[];
  /** Called with the tile id when a tile is pressed. */
  onOpenTopic?: (id: string) => void;
}

/** Help center topic tiles with a monogram, a short description and an article count. Tiles keep their own width and wrap. */
const TopicTileGrid = React.forwardRef<HTMLUListElement, TopicTileGridProps>(({ topics, onOpenTopic, className, ...props }, ref) => (
  <ul ref={ref} className={cn("m-0 flex max-w-full list-none flex-wrap gap-3 p-0", className)} {...props}>
    {topics.map((t) => (
      <li key={t.id} className="list-none">
        <button type="button" onClick={() => onOpenTopic?.(t.id)} className="flex min-h-11 w-[8.5rem] max-w-full sm:w-44 flex-col items-start gap-1 rounded-2xl border border-border bg-card p-4 text-left transition-[background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [@media(hover:hover)]:hover:bg-muted">
          <span aria-hidden className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-foreground">{t.label.charAt(0).toUpperCase()}</span>
          <span className="mt-1 text-sm font-semibold text-foreground">{t.label}</span>
          {t.description && <span className="text-xs text-muted-foreground">{t.description}</span>}
          {t.count !== undefined && <span className="text-xs tabular-nums text-muted-foreground">{t.count} articles</span>}
        </button>
      </li>
    ))}
  </ul>
));
TopicTileGrid.displayName = "TopicTileGrid";
export { TopicTileGrid };
