"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TrashIcon } from "../lib/icons";

export interface ProfilePhotoCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  name?: string;
  email?: string;
  photoUrl?: string;
  hint?: string;
  onUpload?: (file: File) => void;
  onRemove?: () => void;
}

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const ProfilePhotoCard = React.forwardRef<HTMLDivElement, ProfilePhotoCardProps>(
  (
    {
      className,
      name = "Bandi Maya",
      email = "bandi@studio.example",
      photoUrl,
      hint = "PNG or JPG up to 2 MB. Square crops look best.",
      onUpload,
      onRemove,
      ...props
    },
    ref
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null);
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
        <h3 className="font-serif text-lg text-foreground">Profile photo</h3>
        <div className="mt-3 flex items-center gap-4">
          {photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photoUrl}
              alt={`${name} profile photo`}
              className="h-16 w-16 shrink-0 rounded-full border border-border object-cover"
            />
          ) : (
            <span
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-dashed border-border bg-muted font-serif text-xl text-muted-foreground"
              aria-hidden
            >
              {initials(name)}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">{name}</p>
            <p className="truncate text-xs text-muted-foreground">{email}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M12 16V4m0 0 4 4m-4-4-4 4" />
                  <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
                </svg>
                Upload new
              </button>
              {photoUrl ? (
                <button
                  type="button"
                  onClick={onRemove}
                  className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                >
                  <TrashIcon className="h-3 w-3" aria-hidden />
                  Remove
                </button>
              ) : null}
            </div>
          </div>
        </div>
        <p className="mt-3 border-t border-dashed border-border pt-3 text-[11px] text-muted-foreground">{hint}</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg"
          className="sr-only"
          aria-label="Choose a profile photo"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onUpload?.(file);
            e.target.value = "";
          }}
        />
      </div>
    );
  }
);
ProfilePhotoCard.displayName = "ProfilePhotoCard";

export { ProfilePhotoCard };
