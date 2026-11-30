"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";

export interface BookClubMeetingCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  club?: string;
  book?: string;
  author?: string;
  dateLabel?: string;
  location?: string;
  attendees?: string[];
  going?: boolean;
  onRsvp?: (going: boolean) => void;
}

/** Book club meeting card: next meeting, current book, attendees and RSVP. */
export const BookClubMeetingCard = React.forwardRef<HTMLElement, BookClubMeetingCardProps>(function BookClubMeetingCard(
  {
    className,
    club = "The Marginalia Society",
    book = "A Lantern in the Stacks",
    author = "Marion Quill",
    dateLabel = "Thu Dec 4 · 7:00 PM",
    location = "Willowbranch Library, Room 2",
    attendees = ["Iris Vane", "Theo Ashwell", "Sam Okafor", "Priya Nair"],
    going,
    onRsvp,
    ...props
  },
  ref
) {
  const [rsvp, setRsvp] = React.useState<boolean | undefined>(going);
  const choose = (v: boolean) => {
    setRsvp(v);
    onRsvp?.(v);
  };
  return (
    <article ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4", className)} {...props}>
      <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{club}</p>
      <p className="mt-1 break-words text-sm font-semibold text-foreground">{book}</p>
      <p className="break-words text-xs text-muted-foreground">by {author}</p>
      <div className="mt-2 space-y-0.5 text-xs text-muted-foreground">
        <p className="break-words">{dateLabel}</p>
        <p className="break-words">{location}</p>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className="flex -space-x-1.5" aria-label={`${attendees.length} attending`}>
          {attendees.slice(0, 4).map((a) => (
            <InitialsAvatar key={a} name={a} size={24} className="ring-2 ring-card" />
          ))}
        </div>
        <p className="min-w-0 flex-1 break-words text-xs text-muted-foreground">{attendees.length} going</p>
        <div className="flex shrink-0 gap-1" role="group" aria-label="RSVP">
          <button
            type="button"
            aria-pressed={rsvp === true}
            onClick={() => choose(true)}
            className={cn("rounded-full px-2.5 py-1 text-xs font-medium", rsvp === true ? "bg-success/15 text-success" : "bg-muted text-muted-foreground hover:text-foreground", FOCUS_RING)}
          >
            Going
          </button>
          <button
            type="button"
            aria-pressed={rsvp === false}
            onClick={() => choose(false)}
            className={cn("rounded-full px-2.5 py-1 text-xs font-medium", rsvp === false ? "bg-destructive/15 text-destructive" : "bg-muted text-muted-foreground hover:text-foreground", FOCUS_RING)}
          >
            Can&rsquo;t
          </button>
        </div>
      </div>
    </article>
  );
});
