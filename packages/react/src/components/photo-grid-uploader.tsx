"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PlusIcon, ArrowLeftIcon, ArrowRightIcon } from "../lib/icons";

export interface PhotoSlot {
  id: string;
  label: string;
}

export interface PhotoGridUploaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "onAdd"> {
  photos?: PhotoSlot[];
  maxSlots?: number;
  onChange?: (orderedIds: string[]) => void;
  onAdd?: () => void;
}

const DEFAULT_PHOTOS: PhotoSlot[] = [
  { id: "ph-1", label: "Front" },
  { id: "ph-2", label: "Detail" },
  { id: "ph-3", label: "Scale" },
];

const PhotoGridUploader = React.forwardRef<HTMLDivElement, PhotoGridUploaderProps>(
  (
    { className, photos = DEFAULT_PHOTOS, maxSlots = 6, onChange, onAdd, ...props },
    ref
  ) => {
    const [order, setOrder] = React.useState(photos.map((p) => p.id));
    const move = (id: string, dir: -1 | 1) => {
      const i = order.indexOf(id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= order.length) return;
      const next = [...order];
      [next[i], next[j]] = [next[j], next[i]];
      setOrder(next);
      onChange?.(next);
    };
    const byId = new Map(photos.map((p) => [p.id, p]));
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-5",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif text-lg text-foreground">Photos</h3>
          <span className="text-[11px] tabular-nums text-muted-foreground">
            {order.length} of {maxSlots}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {order.map((id, i) => {
            const p = byId.get(id);
            if (!p) return null;
            return (
              <div
                key={id}
                className={cn(
                  "relative flex aspect-square flex-col items-center justify-center rounded-md border bg-muted/50",
                  i === 0 ? "border-primary/50" : "border-border"
                )}
              >
                {i === 0 ? (
                  <span className="absolute left-1 top-1 rounded-full bg-primary px-1.5 py-0.5 text-[9px] font-medium text-primary-foreground">
                    Cover
                  </span>
                ) : null}
                <span className="text-[11px] text-muted-foreground">{p.label}</span>
                <span className="absolute bottom-1 right-1 flex gap-0.5">
                  <button
                    type="button"
                    aria-label={`Move ${p.label} earlier`}
                    disabled={i === 0}
                    onClick={() => move(id, -1)}
                    className="flex h-5 w-5 items-center justify-center rounded border border-border bg-card text-foreground transition-colors hover:bg-muted disabled:opacity-40"
                  >
                    <ArrowLeftIcon className="h-2.5 w-2.5" aria-hidden />
                  </button>
                  <button
                    type="button"
                    aria-label={`Move ${p.label} later`}
                    disabled={i === order.length - 1}
                    onClick={() => move(id, 1)}
                    className="flex h-5 w-5 items-center justify-center rounded border border-border bg-card text-foreground transition-colors hover:bg-muted disabled:opacity-40"
                  >
                    <ArrowRightIcon className="h-2.5 w-2.5" aria-hidden />
                  </button>
                </span>
              </div>
            );
          })}
          {order.length < maxSlots ? (
            <button
              type="button"
              onClick={onAdd}
              className="flex aspect-square flex-col items-center justify-center gap-1 rounded-md border border-dashed border-border text-muted-foreground transition-colors hover:bg-muted"
            >
              <PlusIcon className="h-4 w-4" aria-hidden />
              <span className="text-[10px]">Add photo</span>
            </button>
          ) : null}
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          The first photo is the cover. Use the arrows to reorder.
        </p>
      </div>
    );
  }
);
PhotoGridUploader.displayName = "PhotoGridUploader";

export { PhotoGridUploader };
