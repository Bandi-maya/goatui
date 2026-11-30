"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";
import { FileIcon, XIcon } from "../lib/icons";
import { springSnappy, type LoaderBaseProps } from "../lib/loader-utils";

export interface ComposeAttachment {
  id: string;
  name: string;
  /** Size text, such as "2.4 MB". */
  size?: string;
}
export interface AttachmentComposeBoxProps extends Omit<LoaderBaseProps, "children" | "onChange"> {
  value: string;
  onValueChange: (next: string) => void;
  attachments: ComposeAttachment[];
  onRemoveAttachment: (id: string) => void;
  /** Called with picked files. Turn them into attachments in your app. */
  onAddFiles?: (files: File[]) => void;
  onSend: () => void;
  placeholder?: string;
  disabled?: boolean;
}

/** Message box with attachment chips and a Send button. Ctrl or Cmd with Enter sends. */
export const AttachmentComposeBox = React.forwardRef<HTMLDivElement, AttachmentComposeBoxProps>(
  ({ value, onValueChange, attachments, onRemoveAttachment, onAddFiles, onSend, placeholder = "Write a message", disabled, className, label, ...props }, ref) => {
    const input = React.useRef<HTMLInputElement>(null);
    const can = !disabled && (value.trim().length > 0 || attachments.length > 0);
    return (
      <div ref={ref} className={cn("box-border w-full max-w-md rounded-xl border border-border bg-card p-3 focus-within:ring-2 focus-within:ring-ring", className)} {...props}>
        <textarea
          aria-label={label ?? placeholder}
          value={value}
          rows={3}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => onValueChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && can) { e.preventDefault(); onSend(); } }}
          className="box-border block w-full resize-none appearance-none border-0 bg-transparent p-0 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-50"
        />
        <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0 pt-2">
          <AnimatePresence initial={false}>
            {attachments.map((a) => (
              <motion.li key={a.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={springSnappy} className="flex max-w-full items-center gap-1.5 rounded-lg border border-border bg-muted py-1 pl-2 pr-1 text-xs text-foreground">
                <FileIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <span className="truncate">{a.name}</span>
                {a.size && <span className="shrink-0 text-muted-foreground">{a.size}</span>}
                <button type="button" aria-label={`Remove ${a.name}`} onClick={() => onRemoveAttachment(a.id)} className="grid h-5 w-5 shrink-0 appearance-none place-items-center rounded-md border-0 bg-transparent p-0 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <XIcon className="h-3 w-3" />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <div className="mt-2 flex items-center justify-between">
          <input ref={input} type="file" multiple hidden onChange={(e) => { onAddFiles?.(Array.from(e.target.files ?? [])); e.target.value = ""; }} aria-label="Choose files" />
          <button type="button" disabled={disabled || !onAddFiles} onClick={() => input.current?.click()} className="h-8 appearance-none rounded-lg border border-border bg-transparent px-3 text-xs font-semibold text-foreground transition-transform active:scale-95 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40 motion-reduce:active:scale-100">Attach</button>
          <button type="button" disabled={!can} onClick={onSend} className="h-8 appearance-none rounded-lg border-0 bg-primary px-4 text-xs font-semibold text-primary-foreground transition-transform active:scale-95 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 motion-reduce:active:scale-100">Send</button>
        </div>
      </div>
    );
  },
);
AttachmentComposeBox.displayName = "AttachmentComposeBox";
