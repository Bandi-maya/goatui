"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { UserAvatar } from "./user-avatar";
import { formatCount, formatRelative } from "./social-utils";

export interface SocialPostCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "content"> {
  author: string;
  handle?: string;
  avatarSrc?: string;
  /** ISO date or Date. Shown as relative time with the full date in the tooltip. */
  postedAt: Date | string;
  /** Overrides "now" for the relative time, useful in tests and server rendering. */
  now?: Date | number;
  content: React.ReactNode;
  /** Image, video or link preview. */
  media?: React.ReactNode;
  likes?: number;
  comments?: number;
  shares?: number;
  liked?: boolean;
  defaultLiked?: boolean;
  onLikeChange?: (liked: boolean) => void;
  onComment?: () => void;
  onShare?: () => void;
  /** Slot in the header's right corner, e.g. a menu button. */
  menu?: React.ReactNode;
  locale?: string;
}

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
const HEART = "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z";
const CHAT = "M5 5h14v10H9l-4 4z";
const SEND = "M4 12l16-8-6 16-3-6z";

/** Social post: author row, content, media and like / comment / share actions. */
const SocialPostCard = React.forwardRef<HTMLElement, SocialPostCardProps>(
  ({ author, handle, avatarSrc, postedAt, now, content, media, likes = 0, comments, shares, liked, defaultLiked = false, onLikeChange, onComment, onShare, menu, locale, className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultLiked);
    const isLiked = liked ?? inner;
    const date = new Date(postedAt);
    const action = "inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
    return (
      <article ref={ref} className={cn("rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
        <header className="flex items-center gap-3">
          <UserAvatar name={author} src={avatarSrc} />
          <div className="min-w-0 flex-1 text-sm">
            <p className="truncate font-semibold text-foreground">{author}</p>
            <p className="truncate text-xs text-muted-foreground">
              {handle && <span>{handle} · </span>}
              <time dateTime={date.toISOString()} title={date.toLocaleString(locale)}>{formatRelative(date, now, locale)}</time>
            </p>
          </div>
          {menu}
        </header>
        <div className="mt-3 whitespace-pre-line text-sm leading-relaxed">{content}</div>
        {media && <div className="mt-3 overflow-hidden rounded-xl border border-border">{media}</div>}
        <footer className="mt-3 flex items-center gap-1 border-t border-border pt-2">
          <button
            type="button"
            aria-pressed={isLiked}
            aria-label={`Like, ${likes} likes`}
            onClick={() => {
              const next = !isLiked;
              if (liked === undefined) setInner(next);
              onLikeChange?.(next);
            }}
            className={cn(action, isLiked && "text-destructive hover:text-destructive")}
          >
            <span className={cn(isLiked && "[&_path]:fill-current")}>{icon(HEART)}</span>
            <span className="tabular-nums">{formatCount(likes, locale)}</span>
          </button>
          <button type="button" onClick={onComment} aria-label={`Comment${comments !== undefined ? `, ${comments} comments` : ""}`} className={action}>
            {icon(CHAT)}
            {comments !== undefined && <span className="tabular-nums">{formatCount(comments, locale)}</span>}
          </button>
          <button type="button" onClick={onShare} aria-label={`Share${shares !== undefined ? `, ${shares} shares` : ""}`} className={action}>
            {icon(SEND)}
            {shares !== undefined && <span className="tabular-nums">{formatCount(shares, locale)}</span>}
          </button>
        </footer>
      </article>
    );
  }
);
SocialPostCard.displayName = "SocialPostCard";

export { SocialPostCard };
