"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { XIcon } from "../lib/icons";
import { shimmer, springSoft, type LoaderBaseProps } from "../lib/loader-utils";

export interface LinkPreview {
  title: string;
  description?: string;
  domain: string;
}

export interface LinkPreviewInputProps extends Omit<LoaderBaseProps, "children" | "onToggle" | "onChange"> {
  /** Input text. */
  value: string;
  /** Called with the next text. */
  onValueChange: (next: string) => void;
  /** Preview state: "loading", a resolved preview, or null for none. Resolve it in your app. */
  preview: "loading" | LinkPreview | null;
  /** Called when the preview is dismissed. */
  onDismiss?: () => void;
  /** Input placeholder. */
  placeholder?: string;
}

/** Input that shows a link card below it. Loading shows a skeleton. */
export const LinkPreviewInput = React.forwardRef<HTMLDivElement, LinkPreviewInputProps>(
  ({ value, onValueChange, preview, onDismiss, placeholder = "Paste a link", className, ...props }, ref) => (
    <div ref={ref} className={cn("box-border grid w-full max-w-[min(28rem,100%)] gap-2", className)} {...props}>
      <input
        type="url"
        value={value}
        placeholder={placeholder}
        aria-label={placeholder}
        onChange={(e) => onValueChange(e.target.value)}
        className="box-border h-10 w-full appearance-none rounded-xl border border-border bg-card px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
      />
      <AnimatePresence initial={false} mode="wait">
        {preview === "loading" && (
          <motion.div key="l" role="status" aria-label="Loading preview" className="grid gap-2 rounded-xl border border-border bg-card p-3" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={springSoft}>
            <div className={cn(shimmer, "h-3 w-1/3")} />
            <div className={cn(shimmer, "h-4 w-4/5")} />
            <div className={cn(shimmer, "h-3 w-full")} />
          </motion.div>
        )}
        {preview && preview !== "loading" && (
          <motion.div key={preview.domain + preview.title} className="relative grid gap-0.5 rounded-xl border border-border bg-card p-3 pr-9" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={springSoft}>
            <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">{preview.domain}</span>
            <strong className="text-sm font-semibold text-foreground">{preview.title}</strong>
            {preview.description && <span className="text-xs text-muted-foreground">{preview.description}</span>}
            <button
              type="button"
              aria-label="Remove preview"
              onClick={onDismiss}
              className="absolute right-2 top-2 grid size-6 appearance-none place-items-center rounded-full border-0 bg-transparent p-0 text-muted-foreground outline-none transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <XIcon width={12} height={12} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
);
LinkPreviewInput.displayName = "LinkPreviewInput";
