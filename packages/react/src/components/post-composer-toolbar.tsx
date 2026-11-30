"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { PlusIcon } from "../lib/icons";

export interface ComposerAction {
  id: string;
  label: string;
}

const DEFAULT_ACTIONS: ComposerAction[] = [
  { id: "photo", label: "Photo" },
  { id: "video", label: "Video" },
  { id: "poll", label: "Poll" },
  { id: "emoji", label: "Emoji" },
  { id: "tag", label: "Tag people" },
];

/** Composer toolbar: attachment actions + gated Post button. */
export interface PostComposerToolbarProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onPost"> {
  actions?: ComposerAction[];
  defaultText?: string;
  onAction?: (id: string) => void;
  onPost?: (text: string) => void;
}

export const PostComposerToolbar = React.forwardRef<HTMLDivElement, PostComposerToolbarProps>(
  function PostComposerToolbar(
    {
      className,
      actions = DEFAULT_ACTIONS,
      defaultText = "",
      onAction,
      onPost,
      ...props
    },
    ref
  ) {
    const [text, setText] = React.useState(defaultText);
    const [used, setUsed] = React.useState<string[]>([]);
    const ready = text.trim().length > 0;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <textarea
          aria-label="Post text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
          placeholder="What's happening?"
          className="w-full rounded-md border border-transparent bg-transparent px-1 py-1 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
        <div className="mt-2 flex items-center justify-between gap-2 border-t border-dashed border-border pt-2">
          <div className="flex flex-wrap gap-1">
            {actions.map((a) => {
              const active = used.includes(a.id);
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setUsed(active ? used.filter((u) => u !== a.id) : [...used, a.id]);
                    onAction?.(a.id);
                  }}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-medium",
                    active ? "border-primary bg-primary/10 text-primary" : "border-border bg-transparent text-foreground"
                  )}
                >
                  <PlusIcon className="h-3 w-3" aria-hidden="true" />
                  {a.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            disabled={!ready}
            onClick={() => onPost?.(text.trim())}
            className="shrink-0 rounded-md border border-primary bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground disabled:opacity-40"
          >
            Post
          </button>
        </div>
      </div>
    );
  }
);

export default PostComposerToolbar;
