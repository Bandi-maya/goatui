"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/bff-shared";

export interface PickedImage {
  id: string;
  file: File;
  /** Object URL used for the preview. */
  url: string;
}

export interface ImagePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: readonly PickedImage[];
  defaultValue?: readonly PickedImage[];
  onValueChange?: (images: PickedImage[]) => void;
  /** Maximum images. The add tile disappears at the limit. */
  max?: number;
  disabled?: boolean;
}

let uid = 0;

/** Pick images and see thumbnails with a remove button each. Object URLs are revoked when images are removed or the picker unmounts. */
const ImagePicker = React.forwardRef<HTMLDivElement, ImagePickerProps>(({ value, defaultValue = [], onValueChange, max = 6, disabled, className, ...props }, ref) => {
  const [imgs, setImgs] = useControllable<readonly PickedImage[]>(value, defaultValue, onValueChange as (v: readonly PickedImage[]) => void);
  const input = React.useRef<HTMLInputElement>(null);
  const live = React.useRef(imgs);
  live.current = imgs;
  React.useEffect(() => () => live.current.forEach((i) => URL.revokeObjectURL?.(i.url)), []);
  const add = (files: FileList | null) => {
    const room = max - imgs.length;
    const picked = Array.from(files ?? [])
      .filter((f) => f.type.startsWith("image/"))
      .slice(0, room)
      .map((file) => ({ id: `img-${++uid}`, file, url: URL.createObjectURL?.(file) ?? "" }));
    if (picked.length) setImgs([...imgs, ...picked]);
  };
  return (
    <div ref={ref} className={cn("grid grid-cols-3 gap-3", className)} {...props}>
      {imgs.map((i) => (
        <div key={i.id} className="relative aspect-square overflow-hidden rounded-xl border border-border bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={i.url} alt={i.file.name} className="size-full object-cover" />
          <button
            type="button"
            aria-label={`Remove ${i.file.name}`}
            disabled={disabled}
            onClick={() => {
              URL.revokeObjectURL?.(i.url);
              setImgs(imgs.filter((x) => x.id !== i.id));
            }}
            className="absolute right-1 top-1 grid size-8 place-items-center rounded-full bg-foreground/80 text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span aria-hidden>{"\u00d7"}</span>
          </button>
        </div>
      ))}
      {imgs.length < max && (
        <>
          <input ref={input} type="file" hidden accept="image/*" multiple data-testid="image-input" onChange={(e) => { add(e.target.files); e.target.value = ""; }} />
          <button
            type="button"
            disabled={disabled}
            onClick={() => input.current?.click()}
            className="grid aspect-square min-h-11 place-items-center rounded-xl border-2 border-dashed border-border text-sm text-muted-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
          >
            Add photo
          </button>
        </>
      )}
    </div>
  );
});
ImagePicker.displayName = "ImagePicker";
export { ImagePicker };
