"use client";

import * as React from "react";
import { cn } from "../lib/utils";

const MAX_BIO = 140;

/** The blurb on the kennel card and the listing. Short wins. */
export interface PetBioEditorRowProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPublish"> {
  petName?: string;
  initialBio?: string;
  onPublish?: (bio: string) => void;
}

export const PetBioEditorRow = React.forwardRef<HTMLDivElement, PetBioEditorRowProps>(
  function PetBioEditorRow(
    {
      className,
      petName = "Sample Dog",
      initialBio = "Gentle, house-trained, and convinced every couch is his.",
      onPublish,
      ...props
    },
    ref
  ) {
    const [bio, setBio] = React.useState(initialBio);
    const [published, setPublished] = React.useState(false);
    const over = bio.length > MAX_BIO;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-foreground">Bio, {petName}</p>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              published ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"
            )}
          >
            {published ? "Published" : "Draft"}
          </span>
        </div>
        <textarea
          value={bio}
          onChange={(e) => {
            setBio(e.target.value);
            setPublished(false);
          }}
          aria-label="Pet bio"
          rows={2}
          className="mt-2 w-full resize-none rounded-md border border-border bg-background px-2 py-1.5 text-xs text-foreground"
        />
        <div className="mt-1 flex items-center justify-between gap-2">
          <p className={cn("text-xs tabular-nums", over ? "text-destructive" : "text-muted-foreground")}>
            {bio.length}/{MAX_BIO}
          </p>
          <button
            type="button"
            disabled={over || bio.trim().length === 0}
            onClick={() => {
              setPublished(true);
              onPublish?.(bio.trim());
            }}
            className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90 active:scale-[0.97] motion-reduce:transition-none disabled:opacity-50"
          >
            Publish bio
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-1.5 text-xs text-muted-foreground">
          {published
            ? "Published to the kennel card and the listing."
            : over
              ? "Too long. Cut it under the limit to publish."
              : "Lead with personality, not history."}
        </p>
      </div>
    );
  }
);

export default PetBioEditorRow;
