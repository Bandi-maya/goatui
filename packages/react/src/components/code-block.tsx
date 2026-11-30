"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { IconCheck, IconCopy } from "../lib/sections";

export interface CodeBlockProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  "aria-label"?: string;
  code: string;
  language?: string;
  filename?: string;
  /** Prefix each line with its number. Default false. */
  lineNumbers?: boolean;
  copiedLabel?: string;
  copyLabel?: string;
}

/** In-article code block with a filename tab, optional line numbers and a copy button. */
const CodeBlock = React.forwardRef<HTMLElement, CodeBlockProps>(
  ({ className, "aria-label": ariaLabel, code, language, filename, lineNumbers = false, copiedLabel = "Copied", copyLabel = "Copy code", ...props }, ref) => {
    const [copied, setCopied] = React.useState(false);
    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
    const copy = async () => {
      try {
        await navigator.clipboard.writeText(code);
      } catch {
        /* clipboard unavailable */
      }
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    };
    const lines = code.replace(/\n$/, "").split("\n");
    return (
      <section ref={ref} aria-label={ariaLabel} className={cn("w-full", className)} {...props}>
        <figure className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-xl border border-border">
            <div className="flex items-center justify-between gap-2 border-b border-border bg-muted/60 px-3 py-1.5">
              <figcaption className="min-w-0 truncate text-xs font-medium text-muted-foreground">
                {filename ?? language ?? "code"}
              </figcaption>
              <button
                type="button"
                onClick={copy}
                aria-label={copied ? copiedLabel : copyLabel}
                className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {copied ? <IconCheck size={14} className="text-success" /> : <IconCopy size={14} />}
                {copied ? copiedLabel : copyLabel}
              </button>
            </div>
            <pre className="overflow-x-auto bg-muted/30 p-4 text-[13px] leading-relaxed text-foreground">
              {lineNumbers ? (
                <code>
                  {lines.map((l, i) => (
                    <span key={i} className="block">
                      <span aria-hidden className="mr-4 inline-block w-6 select-none text-right text-muted-foreground/60">{i + 1}</span>
                      {l || " "}
                    </span>
                  ))}
                </code>
              ) : (
                <code>{code}</code>
              )}
            </pre>
          </div>
        </figure>
      </section>
    );
  }
);
CodeBlock.displayName = "CodeBlock";

export { CodeBlock };
