"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { CheckIcon, FileIcon, XIcon } from "../lib/icons";

export interface UploadItem {
  id: string | number;
  name: string;
  size: string;
  progress: number; // 0-100
  state?: "uploading" | "done" | "failed";
}

export interface UploadProgressListProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: UploadItem[];
  onCancel?: (id: UploadItem["id"]) => void;
  onRetry?: (id: UploadItem["id"]) => void;
}

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

const DEFAULT_ITEMS: UploadItem[] = [
  { id: 1, name: "brand-guidelines.pdf", size: "2.4 MB", progress: 100, state: "done" },
  { id: 2, name: "hero-mockup.png", size: "814 KB", progress: 46, state: "uploading" },
  { id: 3, name: "keynote-final.mp4", size: "48 MB", progress: 12, state: "failed" },
];

const BAR: Record<string, string> = {
  failed: "bg-destructive",
  done: "bg-success",
  uploading: "bg-primary",
};

// Upload queue: one row per file with its own live progress bar, cancel while
// in flight, retry when failed, and a springy collapse when a row leaves.
// Distinct from FileDropzone (a dropzone panel) and the single-bar Progress -
// this is the multi-file progress surface.
const UploadProgressList = React.forwardRef<HTMLDivElement, UploadProgressListProps>(
  ({ className, items = DEFAULT_ITEMS, onCancel, onRetry, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    return (
      <div
        ref={ref}
        className={cn(
          "w-full max-w-full overflow-hidden rounded-md border border-border bg-card",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <ul className="flex flex-col divide-y divide-border">
          <AnimatePresence initial={false}>
            {items.map((item) => {
              const state = item.state || (item.progress >= 100 ? "done" : "uploading");
              return (
                <motion.li
                  key={item.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0, transition: { duration: 0.15, ease: "easeIn" } }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col gap-1.5 px-3.5 py-3 sm:px-4">
                    <p className="max-w-full break-words text-[13px] font-semibold leading-snug text-foreground">{item.name}</p>
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                        <FileIcon className="h-3 w-3" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div
                          className="h-1 w-full overflow-hidden rounded-full bg-muted"
                          role="progressbar"
                          aria-valuenow={Math.round(item.progress)}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={item.name}
                        >
                          <motion.div
                            className={cn("h-full rounded-full", BAR[state])}
                            initial={false}
                            animate={{ width: `${Math.max(0, Math.min(100, item.progress))}%` }}
                            transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASE_OUT }}
                          />
                        </div>
                        <span className="mt-1 block text-[11px] tabular-nums text-muted-foreground">
                          {state === "failed" ? "Failed" : state === "done" ? item.size : `${Math.round(item.progress)}%`}
                        </span>
                      </div>
                      {state === "uploading" && onCancel && (
                        <button
                          type="button"
                          onClick={() => onCancel(item.id)}
                          aria-label={`Cancel ${item.name}`}
                          className="-my-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <XIcon className="h-[13px] w-[13px]" />
                        </button>
                      )}
                      {state === "failed" && onRetry && (
                        <button
                          type="button"
                          onClick={() => onRetry(item.id)}
                          className="min-h-11 shrink-0 rounded-md border border-border px-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          Retry
                        </button>
                      )}
                      {state === "done" && (
                        <span
                          aria-label="Uploaded"
                          className="-my-2 flex h-11 w-11 shrink-0 items-center justify-center text-success"
                        >
                          <CheckIcon className="h-4 w-4" strokeWidth={2.4} />
                        </span>
                      )}
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    );
  }
);
UploadProgressList.displayName = "UploadProgressList";

export { UploadProgressList };
export default UploadProgressList;
