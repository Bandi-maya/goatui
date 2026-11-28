"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { FavouriteIcon, ArrowDown01Icon, BubbleChatIcon } from "@hugeicons/core-free-icons";

export interface CommentItem {
  id: string | number;
  author: string;
  time: string;
  body: string;
  likes: number;
  replies?: CommentItem[];
}

export interface CommentListProps extends React.HTMLAttributes<HTMLDivElement> {
  comments?: CommentItem[];
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TAP = { scale: 0.96 };

const AVATAR_TINTS = [
  "bg-primary/10 text-primary",
  "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  "bg-rose-500/10 text-rose-700 dark:text-rose-300",
];

function defaultComments(): CommentItem[] {
  return [
    {
      id: 1,
      author: "Priya Nair",
      time: "2h ago",
      body: "The stacked card layout at 360px reads much better than the squeezed table. Ship it.",
      likes: 4,
      replies: [
        {
          id: 11,
          author: "Bandi",
          time: "1h ago",
          body: "Agreed. Keeping the full grid for 768 and up though.",
          likes: 2,
        },
      ],
    },
    {
      id: 2,
      author: "Arjun Mehta",
      time: "5h ago",
      body: "Can the timeline get a compact density for mobile? The two-line rows feel tall in long lists.",
      likes: 1,
      replies: [],
    },
    {
      id: 3,
      author: "Sara Iyer",
      time: "Yesterday",
      body: "Chevron paging on the week view is exactly how Google Calendar handles small screens. Nice.",
      likes: 6,
      replies: [],
    },
  ];
}

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const CommentRow: React.FC<{
  comment: CommentItem;
  depth: number;
  tint: string;
  liked: Set<string | number>;
  onLike: (id: string | number) => void;
  collapsed: Set<string | number>;
  onCollapse: (id: string | number) => void;
  reduceMotion: boolean | null;
}> = ({ comment, depth, tint, liked, onLike, collapsed, onCollapse, reduceMotion }) => {
  const isLiked = liked.has(comment.id);
  const replyCount = comment.replies?.length ?? 0;
  const isCollapsed = collapsed.has(comment.id);
  return (
    <li>
      <div className="flex items-start gap-2 sm:gap-2.5">
        <span
          className={clsx(
            "flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full text-[10px] sm:text-[11px] font-bold",
            tint
          )}
          aria-hidden
        >
          {initials(comment.author)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="text-[11px] sm:text-xs font-bold text-foreground">{comment.author}</span>
            <span className="text-[9px] sm:text-[10px] text-muted-foreground/70">{comment.time}</span>
          </div>
          <p className="mt-0.5 text-[11px] sm:text-xs leading-relaxed text-foreground/90">{comment.body}</p>
          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <motion.button
              type="button"
              whileTap={reduceMotion ? undefined : TAP}
              onClick={() => onLike(comment.id)}
              aria-pressed={isLiked}
              aria-label={isLiked ? `Unlike ${comment.author}'s comment` : `Like ${comment.author}'s comment`}
              className={clsx(
                "flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold tabular-nums outline-none transition-colors duration-150",
                "focus-visible:ring-2 focus-visible:ring-ring",
                isLiked
                  ? "border-rose-500/50 bg-rose-500/10 text-rose-600 dark:text-rose-300"
                  : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <HugeiconsIcon icon={FavouriteIcon} size={10} strokeWidth={2} />
              {comment.likes + (isLiked ? 1 : 0)}
            </motion.button>
            {replyCount > 0 && (
              <motion.button
                type="button"
                whileTap={reduceMotion ? undefined : TAP}
                onClick={() => onCollapse(comment.id)}
                aria-expanded={!isCollapsed}
                className="flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                <motion.span
                  animate={{ rotate: isCollapsed ? -90 : 0 }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                  className="flex"
                >
                  <HugeiconsIcon icon={ArrowDown01Icon} size={10} strokeWidth={2} />
                </motion.span>
                {isCollapsed ? `${replyCount} ${replyCount === 1 ? "reply" : "replies"}` : "Hide"}
              </motion.button>
            )}
          </div>
        </div>
      </div>
      {replyCount > 0 && !isCollapsed && (
        <ul className="ml-3.5 sm:ml-4 mt-2 space-y-2.5 border-l-2 border-border/70 pl-2.5 sm:pl-3">
          {comment.replies!.map((reply, i) => (
            <CommentRow
              key={reply.id}
              comment={reply}
              depth={depth + 1}
              tint={AVATAR_TINTS[(depth + 1 + i) % AVATAR_TINTS.length]}
              liked={liked}
              onLike={onLike}
              collapsed={collapsed}
              onCollapse={onCollapse}
              reduceMotion={reduceMotion}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

const CommentList = React.forwardRef<HTMLDivElement, CommentListProps>(
  (
    {
      className,
      comments = defaultComments(),
      title = "Discussion",
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [liked, setLiked] = React.useState<Set<string | number>>(new Set());
    const [collapsed, setCollapsed] = React.useState<Set<string | number>>(new Set());

    const toggleIn = (set: Set<string | number>, id: string | number) => {
      const next = new Set(set);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    };

    const countAll = (list: CommentItem[]): number =>
      list.reduce((n, c) => n + 1 + (c.replies ? countAll(c.replies) : 0), 0);
    const total = countAll(comments);

    return (
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mb-2.5 sm:mb-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
          <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground">{title}</h3>
          <span className="flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[9px] sm:text-[10px] font-bold tabular-nums text-muted-foreground">
            <HugeiconsIcon icon={BubbleChatIcon} size={10} strokeWidth={2} />
            {total}
          </span>
        </div>
        <ul className="space-y-3">
          {comments.map((comment, i) => (
            <CommentRow
              key={comment.id}
              comment={comment}
              depth={0}
              tint={AVATAR_TINTS[i % AVATAR_TINTS.length]}
              liked={liked}
              onLike={(id) => setLiked((s) => toggleIn(s, id))}
              collapsed={collapsed}
              onCollapse={(id) => setCollapsed((s) => toggleIn(s, id))}
              reduceMotion={reduceMotion}
            />
          ))}
        </ul>
      </div>
    );
  }
);
CommentList.displayName = "CommentList";

export default CommentList;
