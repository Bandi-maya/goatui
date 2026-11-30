"use client";

import * as React from "react";
import { SocialCommentList, EventInviteCard, FollowButton, FollowerList, GroupMemberGrid, SocialLinkPreview, LiveRoomCard, PollCard, ProfileHeader, ReactionPicker, ReactionSummary, ShareSheet, SocialPostCard, SocialStats, StoryRow } from "@goatui/react";

const NAMES = ["Asha Rao", "Ravi Kumar", "Meera Iyer", "Dev Patel", "Sana Khan", "Leo Park"];

function ShareDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm" onClick={() => setOpen(true)}>Share</button>
      <ShareSheet open={open} onOpenChange={setOpen} url="https://goatui.dev/post/1" targets={[{ id: "wa", label: "WhatsApp", icon: "💬" }, { id: "mail", label: "Email", icon: "✉️" }, { id: "x", label: "Post", icon: "↗" }]} />
    </>
  );
}

function SummaryDemo() {
  const [mine, setMine] = React.useState<string | null>("👍");
  const base: Record<string, number> = { "👍": 11, "❤️": 4, "😂": 2 };
  return <ReactionSummary reactions={Object.entries(base).map(([emoji, n]) => ({ emoji, count: n + (mine === emoji ? 1 : 0), mine: mine === emoji }))} onToggle={(e) => setMine(mine === e ? null : e)} />;
}

/** Demos keyed by docs slug: Social UI. */
export const GALLERY_DEMOS_E: Record<string, () => React.ReactElement> = {
  "social-post-card": () => <div className="max-w-md"><SocialPostCard author="Asha Rao" handle="asha" postedAt={new Date(Date.now() - 3600_000)} content="Shipped the new feed today. Faster, calmer, fewer taps." likes={24} comments={3} shares={1} onComment={() => {}} onShare={() => {}} /></div>,
  "poll-card": () => <div className="max-w-sm"><PollCard question="Favourite pet?" options={[{ id: "c", label: "Cats", votes: 12 }, { id: "d", label: "Dogs", votes: 9 }, { id: "f", label: "Fish", votes: 2 }]} /></div>,
  "story-row": () => <StoryRow onAdd={() => {}} stories={NAMES.map((name, i) => ({ id: String(i), name: name.split(" ")[0], seen: i > 2 }))} />,
  "follower-list": () => <div className="max-w-sm"><FollowerList people={NAMES.slice(0, 4).map((name, i) => ({ id: String(i), name, handle: name.split(" ")[0].toLowerCase(), following: i === 1 }))} onFollowChange={() => new Promise((r) => setTimeout(r, 500))} /></div>,
  "follow-button": () => <FollowButton name="Asha Rao" onFollowChange={() => new Promise((r) => setTimeout(r, 500))} />,
  "profile-header": () => <div className="max-w-md"><ProfileHeader name="Asha Rao" handle="asha" verified status="online" bio="Product designer. Coffee, type and trains." stats={[{ label: "Posts", value: 48 }, { label: "Followers", value: 12400 }, { label: "Following", value: 310 }]} actions={<FollowButton name="Asha Rao" />} /></div>,
  "social-stats": () => <SocialStats stats={[{ label: "Posts", value: 48 }, { label: "Followers", value: 12400, href: "#" }, { label: "Following", value: 310, href: "#" }]} />,
  "reaction-picker": () => <ReactionPicker />,
  "reaction-summary": () => <SummaryDemo />,
  "share-sheet": () => <ShareDemo />,
  "event-invite-card": () => <div className="max-w-sm"><EventInviteCard title="Sunday picnic" startsAt={new Date(Date.now() + 5 * 86400_000)} location="Cubbon Park, Bengaluru" host="Asha" goingCount={12} attendees={NAMES.map((name) => ({ name }))} description="Bring a blanket. We have the snacks." /></div>,
  "group-member-grid": () => <div className="max-w-sm"><GroupMemberGrid max={7} onSelect={() => {}} members={NAMES.map((name, i) => ({ id: String(i), name: name.split(" ")[0], role: i === 0 ? "owner" : i === 1 ? "admin" : "member", status: i % 2 ? "online" : "offline" }))} /></div>,
  "live-room-card": () => <div className="grid max-w-sm gap-3"><LiveRoomCard title="Design crit" topic="Feed redesign" host="Asha" listeners={1520} speakers={NAMES.slice(0, 3).map((name) => ({ name }))} onJoin={() => {}} /><LiveRoomCard title="Morning standup" host="Ravi" ended /></div>,
  "social-comment-list": () => <div className="max-w-md"><SocialCommentList onReply={() => {}} onLike={() => {}} comments={[{ id: "1", author: "Asha Rao", text: "This is great.", postedAt: new Date(Date.now() - 7200_000), likes: 3, replies: [{ id: "2", author: "Ravi Kumar", text: "Agreed, the motion is subtle.", postedAt: new Date(Date.now() - 3600_000) }] }, { id: "3", author: "Meera Iyer", text: "Can we get dark mode?", postedAt: new Date(Date.now() - 600_000) }]} /></div>,
  "social-link-preview": () => <div className="grid max-w-md gap-3"><SocialLinkPreview href="https://example.com/post" title="How we rebuilt the feed" description="A short write-up on speed, calm and fewer taps." /></div>,
};
