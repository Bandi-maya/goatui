"use client";

import * as React from "react";
import { CopyButton } from "../lib/dev-kit";
import { cn } from "../lib/utils";

export interface TerminalLine {
  /** "cmd" lines get a prompt; "out" lines are output; "err" lines are errors. */
  kind: "cmd" | "out" | "err";
  text: string;
}

export interface TerminalWindowProps {
  lines: readonly TerminalLine[];
  title?: string;
  /** Prompt symbol. Default "$". */
  prompt?: string;
  className?: string;
}

/** Terminal window. Copy takes only the command lines, without prompts or output. */
function TerminalWindow({ lines, title = "Terminal", prompt = "$", className }: TerminalWindowProps) {
  const cmds = lines.filter((l) => l.kind === "cmd").map((l) => l.text).join("\n");
  return (
    <figure className={cn("overflow-hidden rounded-2xl border border-border bg-background text-foreground", className)}>
      <figcaption className="flex items-center justify-between border-b border-border bg-muted px-3">
        <span className="flex items-center gap-2 text-xs text-muted-foreground">
          <span aria-hidden="true" className="flex gap-1"><i className="size-2.5 rounded-full bg-muted-foreground/40" /><i className="size-2.5 rounded-full bg-muted-foreground/40" /><i className="size-2.5 rounded-full bg-muted-foreground/40" /></span>
          {title}
        </span>
        {cmds && <CopyButton text={cmds} label="Copy commands" />}
      </figcaption>
      <pre tabIndex={0} role="log" aria-label={title} className="overflow-x-auto p-4 font-mono text-sm leading-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {lines.map((l, i) => (
          <div key={i} className={cn("whitespace-pre", l.kind === "out" && "text-muted-foreground", l.kind === "err" && "text-destructive")}>
            {l.kind === "cmd" && <span aria-hidden="true" className="mr-2 text-success select-none">{prompt}</span>}
            {l.kind === "err" && <span className="sr-only">Error: </span>}
            {l.text}
          </div>
        ))}
      </pre>
    </figure>
  );
}

export { TerminalWindow };
