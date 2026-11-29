"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];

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

// Upload queue: one row per file with its own live progress bar, cancel while
// in flight, retry when failed, and a springy collapse when a row leaves.
// Distinct from FileUpload (a dropzone panel) and the single-bar Progress -
// this is the multi-file progress surface.
const UploadProgressList = React.forwardRef<HTMLDivElement, UploadProgressListProps>(
  ({ className, items = [], onCancel, onRetry, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    return (
      <div
        ref={ref}
        className={clsx(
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
              const barColor =
                state === "failed"
                  ? "hsl(var(--destructive, 0 84% 60%))"
                  : state === "done"
                    ? "hsl(var(--success, 142 71% 45%))"
                    : "hsl(var(--primary))";
              return (
                <motion.li
                  key={item.id}
                  layout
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
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <path d="M14 2v6h6" />
                      </svg>
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: barColor }}
                          initial={false}
                          animate={{ width: `${Math.max(0, Math.min(100, item.progress))}%` }}
                          transition={{ duration: 0.3, ease: EASE_OUT }}
                        />
                      </div>
                      <span className="mt-1 block text-[11px] tabular-nums text-muted-foreground">
                        {state === "failed" ? "Failed" : state === "done" ? item.size : `${Math.round(item.progress)}%`}
                      </span>
                    </div>
                    {state === "uploading" && onCancel && (
                      <button
                        onClick={() => onCancel(item.id)}
                        aria-label={`Cancel ${item.name}`}
                        className="flex h-11 w-11 -my-2 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                          <path d="M18 6 6 18M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                    {state === "failed" && onRetry && (
                      <button
                        onClick={() => onRetry(item.id)}
                        className="min-h-[44px] shrink-0 rounded-md border border-border px-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
                      >
                        Retry
                      </button>
                    )}
                    {state === "done" && (
                      <span
                        aria-label="Uploaded"
                        className="flex h-11 w-11 -my-2 shrink-0 items-center justify-center"
                        style={{ color: "hsl(var(--success, 142 71% 45%))" }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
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

export default function UploadProgressListDemo() {
  const [items, setItems] = React.useState<UploadItem[]>([
    { id: 1, name: "brand-guidelines.pdf", size: "2.4 MB", progress: 100, state: "done" },
    { id: 2, name: "hero-mockup.png", size: "814 KB", progress: 46, state: "uploading" },
    { id: 3, name: "keynote-final.mp4", size: "48 MB", progress: 12, state: "failed" },
  ]);

  // Simulate the in-flight upload creeping forward.
  React.useEffect(() => {
    const t = setInterval(() => {
      setItems((its) =>
        its.map((i) =>
          i.state === "uploading"
            ? { ...i, progress: Math.min(100, i.progress + 2), state: i.progress >= 98 ? "done" : "uploading" }
            : i
        )
      );
    }, 400);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="w-full max-w-md">
      <UploadProgressList
        items={items}
        onCancel={(id) => setItems((its) => its.filter((i) => i.id !== id))}
        onRetry={(id) =>
          setItems((its) => its.map((i) => (i.id === id ? { ...i, progress: 0, state: "uploading" } : i)))
        }
      />
    </div>
  );
}
