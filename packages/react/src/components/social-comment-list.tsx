"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { UserAvatar } from "./user-avatar";
import { formatRelative } from "./social-utils";

export interface SocialCommentItem {
  id: string;
  author: string;
  avatarSrc?: string;
  text: React.ReactNode;
  postedAt: Date | string;
  likes?: number;
  liked?: boolean;
  /** One level of replies. */
  replies?: readonly SocialCommentItem[];
}

export interface SocialCommentListProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "children"> {
  comments: readonly SocialCommentItem[];
  onReply?: (id: string) => void;
  onLike?: (id: string, liked: boolean) => void;
  now?: Date | number;
  locale?: string;
  emptyText?: string;
}

function Row({ c, nested, onReply, onLike, now, locale }: { c: SocialCommentItem; nested?: boolean } & Pick<SocialCommentListProps, "onReply" | "onLike" | "now" | "locale">) {
  const d = new Date(c.postedAt);
  const btn = "min-h-8 cursor-pointer rounded-md px-1 text-xs text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <li className="flex gap-3">
      <UserAvatar name={c.author} src={c.avatarSrc} size={nested ? "sm" : "md"} />
      <div className="min-w-0 flex-1">
        <div className="rounded-2xl bg-muted px-3 py-2 text-sm">
          <p className="text-xs font-semibold text-foreground">{c.author}</p>
          <div className="text-foreground/90">{c.text}</div>
        </div>
        <div className="mt-0.5 flex items-center gap-2 px-1">
          <time dateTime={d.toISOString()} className="text-xs text-muted-foreground">{formatRelative(d, now, locale)}</time>
          {onLike && (
            <button type="button" aria-pressed={!!c.liked} onClick={() => onLike(c.id, !c.liked)} className={cn(btn, c.liked && "font-semibold text-primary")}>
              Like{c.likes ? ` · ${c.likes}` : ""}
            </button>
          )}
          {onReply && !nested && <button type="button" onClick={() => onReply(c.id)} className={btn}>Reply</button>}
        </div>
        {c.replies && c.replies.length > 0 && (
          <ul className="mt-2 space-y-3">
            {c.replies.map((r) => (
              <Row key={r.id} c={r} nested onReply={onReply} onLike={onLike} now={now} locale={locale} />
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

/** Comment thread with one level of replies, like and reply actions. */
const SocialCommentList = React.forwardRef<HTMLUListElement, SocialCommentListProps>(({ comments, onReply, onLike, now, locale, emptyText = "No comments yet.", className, ...props }, ref) => {
  if (comments.length === 0) return <p className="py-6 text-center text-xs text-muted-foreground">{emptyText}</p>;
  return (
    <ul ref={ref} className={cn("space-y-4", className)} {...props}>
      {comments.map((c) => (
        <Row key={c.id} c={c} onReply={onReply} onLike={onLike} now={now} locale={locale} />
      ))}
    </ul>
  );
});
SocialCommentList.displayName = "SocialCommentList";

export { SocialCommentList };
