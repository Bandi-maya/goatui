"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface AlbumGridTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  title?: string;
  artist?: string;
  coverUrl?: string;
  /** e.g. "2024". */
  year?: string;
  onSelect?: () => void;
}

/** Album grid tile: cover, title and artist for album grids. */
export const AlbumGridTile = React.forwardRef<HTMLDivElement, AlbumGridTileProps>(function AlbumGridTile(
  { className, title, artist, coverUrl, year, onSelect, ...props }, ref
) {
  const body = (
    <>
      {coverUrl ? (
        <img alt="" src={coverUrl} className="aspect-square w-full rounded-lg bg-muted object-cover" />
      ) : (
        <div aria-hidden="true" className="aspect-square w-full rounded-lg bg-muted" />
      )}
      <p className="mt-2 truncate text-sm font-semibold text-foreground">{title}</p>
      <p className="truncate text-xs text-muted-foreground">
        {artist}
        {artist && year && " · "}
        {year}
      </p>
    </>
  );
  const cls = cn("block w-full max-w-[180px] text-left", className);
  if (onSelect) {
    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} type="button" onClick={onSelect} className={cn(cls, "rounded-lg transition-transform duration-150 ease-out active:scale-[0.98] motion-reduce:transition-none", FOCUS_RING)} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
        {body}
      </button>
    );
  }
  return (
    <div ref={ref} className={cls} {...props}>
      {body}
    </div>
  );
});
