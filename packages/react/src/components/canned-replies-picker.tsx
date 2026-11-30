"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CannedReply {
  id: string;
  title: string;
  text: string;
  tag: string;
}

export interface CannedRepliesPickerProps extends React.HTMLAttributes<HTMLDivElement> {
  replies?: CannedReply[];
  title?: string;
  onPick?: (reply: CannedReply) => void;
}

const DEFAULT_REPLIES: CannedReply[] = [
  { id: "c1", title: "Refund policy", text: "We refund annual plans within 30 days of purchase, no questions asked.", tag: "Billing" },
  { id: "c2", title: "Reset password", text: "You can reset your password from Settings > Security > Reset password.", tag: "Account" },
  { id: "c3", title: "Data export", text: "A full export is available under Settings > Workspace > Export data.", tag: "Account" },
  { id: "c4", title: "GST invoice", text: "We add GST details to invoices from Settings > Billing > Tax information.", tag: "Billing" },
];

const CannedRepliesPicker = React.forwardRef<HTMLDivElement, CannedRepliesPickerProps>(
  ({ className, replies = DEFAULT_REPLIES, title = "Saved replies", onPick, ...props }, ref) => {
    const [query, setQuery] = React.useState("");
    const [tag, setTag] = React.useState<string | null>(null);
    const tags = Array.from(new Set(replies.map((r) => r.tag)));
    const q = query.trim().toLowerCase();
    const shown = replies.filter(
      (r) =>
        (!tag || r.tag === tag) &&
        (!q || r.title.toLowerCase().includes(q) || r.text.toLowerCase().includes(q))
    );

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
        <h3 className="mb-2 font-serif text-lg text-foreground">{title}</h3>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search replies"
          aria-label="Search saved replies"
          className="mb-2 min-h-11 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <div className="mb-2 flex flex-wrap gap-1">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tag === t}
              onClick={() => setTag(tag === t ? null : t)}
              className={cn(
                "min-h-11 rounded px-2 text-xs transition-colors duration-150",
                tag === t ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {t}
            </button>
          ))}
        </div>
        <ul className="divide-y divide-dashed divide-border">
          {shown.map((r) => (
            <li key={r.id}>
              <button
                type="button"
                onClick={() => onPick?.(r)}
                className="w-full py-2.5 text-left transition-colors duration-150 hover:bg-muted/50"
              >
                <span className="text-sm font-medium text-foreground">{r.title}</span>
                <span className="mt-0.5 block truncate text-xs text-muted-foreground">{r.text}</span>
              </button>
            </li>
          ))}
          {shown.length === 0 && (
            <li className="py-4 text-center text-sm text-muted-foreground">No replies match</li>
          )}
        </ul>
      </div>
    );
  }
);
CannedRepliesPicker.displayName = "CannedRepliesPicker";

export { CannedRepliesPicker };
