"use client";

import * as React from "react";
import {
  ActivityFeedWorker as ActivityFeed, AvatarList, ChangelogList, CommentList, ContactList, FileList, FilterableActivityFeed, InfiniteList,
  LeaderboardList, MilestoneList, NotificationFeed, PinnedList, QueueList, RankedList, ReviewList, SelectionList,
  SwipeActionList, ThreadedActivityFeed, TransactionList, VersionHistoryList,
} from "@goatui/react";

const ACT = [
  { id: "1", actor: "Ada Lovelace", action: "commented on", target: "Analytical Engine", time: "2m", group: "Today", unread: true },
  { id: "2", actor: "Alan Turing", action: "merged", target: "Pull request 12", time: "1h", group: "Today" },
  { id: "3", actor: "Grace Hopper", action: "opened", target: "Issue 4", time: "2d", group: "Earlier" },
];
const FACT = [{ ...ACT[0], type: "comment" }, { ...ACT[1], type: "merge" }, { ...ACT[2], type: "issue" }];
const THREAD = [{ ...ACT[0], replies: [ACT[1], ACT[2]] }, { id: "9", actor: "Linus T", action: "pushed to", target: "main", time: "3h", group: "Today" }];
const PEOPLE = ["Ada Lovelace", "Alan Turing", "Grace Hopper", "Linus Torvalds", "Margaret Hamilton", "Dennis Ritchie"].map((name, i) => ({ id: String(i), name, role: "Engineer", status: (["online", "away", "offline"] as const)[i % 3] }));

function Infinite() {
  const [n, setN] = React.useState(6);
  return <InfiniteList className="w-full max-w-sm" items={Array.from({ length: n }, (_, i) => i + 1)} getKey={String} renderItem={(i) => <p className="px-3 py-3 text-sm text-foreground">Row {i}</p>} hasMore={n < 18} onLoadMore={() => setN((v) => Math.min(v + 6, 18))} />;
}
function FilesDemo() {
  const [f, setF] = React.useState([{ id: "1", name: "brief.pdf", size: 482000, modified: "Today" }, { id: "2", name: "photos.zip", size: 18400000, progress: 62 }]);
  return <FileList className="w-full max-w-sm" files={f} onRemove={(id) => setF((x) => x.filter((y) => y.id !== id))} />;
}

export const FEED_DEMOS: Record<string, () => React.ReactElement> = {
  "activity-feed": () => <ActivityFeed className="w-full max-w-md" items={ACT} />,
  "threaded-activity-feed": () => <ThreadedActivityFeed className="w-full max-w-md" items={THREAD} defaultOpen={["1"]} />,
  "filterable-activity-feed": () => <FilterableActivityFeed className="w-full max-w-md" items={FACT} />,
  "changelog-list": () => <ChangelogList className="w-full max-w-md" entries={[{ version: "2.1.0", date: "Nov 24", summary: "Feeds and lists", changes: [{ kind: "added", text: "ActivityFeed and friends" }, { kind: "fixed", text: "Focus ring on dock items" }] }, { version: "2.0.0", date: "Oct 30", summary: "Navbars", changes: [{ kind: "changed", text: "Tokens renamed" }, { kind: "removed", text: "Legacy tab bar" }] }]} />,
  "version-history-list": () => <VersionHistoryList className="w-full max-w-md" versions={[{ id: "v3", label: "Published draft", author: "Ada", time: "Today, 9:12", note: "+14 / -3" }, { id: "v2", label: "Edited intro", author: "Alan", time: "Yesterday", note: "+40 / -12" }, { id: "v1", label: "First draft", author: "Ada", time: "Mon", note: "+220" }]} />,
  "milestone-list": () => <MilestoneList className="w-full max-w-md" milestones={[{ id: "1", title: "Design signed off", due: "Oct 12", progress: 100 }, { id: "2", title: "Beta launch", due: "Nov 30", progress: 64, note: "Waiting on QA" }, { id: "3", title: "General release", due: "Jan 15", progress: 8 }]} />,
  "review-list": () => <ReviewList className="w-full max-w-md" reviews={[{ id: "1", author: "Ada Lovelace", rating: 5, title: "Solid", body: "Fast and easy to wire up.", date: "Nov 2", helpful: 4 }, { id: "2", author: "Alan Turing", rating: 3, body: "Good, but docs could go deeper.", date: "Oct 28", helpful: 1 }]} />,
  "leaderboard-list": () => <LeaderboardList className="w-full max-w-md" youId="3" entries={[{ id: "1", name: "Ada Lovelace", score: 4820 }, { id: "2", name: "Alan Turing", score: 4410 }, { id: "3", name: "Mina Rao", score: 3900 }, { id: "4", name: "Grace Hopper", score: 2100 }]} />,
  "ranked-list": () => <RankedList className="w-full max-w-sm" items={[{ id: "a", label: "Speed", hint: "Feels instant" }, { id: "b", label: "Price" }, { id: "c", label: "Support", hint: "Real people" }]} />,
  "notification-feed": () => <NotificationFeed className="w-full max-w-md" items={[{ id: "1", actor: "Ada", text: "mentioned you in Roadmap", time: "2m", group: "Today" }, { id: "2", actor: "Alan", text: "approved your request", time: "1h", group: "Today" }, { id: "3", actor: "Grace", text: "shared a file", time: "Mon", group: "Earlier", read: true }]} />,
  "avatar-list": () => <div className="flex w-full max-w-sm flex-col gap-4"><AvatarList people={PEOPLE} max={4} /><AvatarList layout="rows" people={PEOPLE.slice(0, 3)} /></div>,
  "contact-list": () => <ContactList className="w-full max-w-sm" contacts={[{ id: "1", name: "Ada Lovelace", detail: "ada@example.com" }, { id: "2", name: "Alan Turing", detail: "alan@example.com" }, { id: "3", name: "Bo Kim" }, { id: "4", name: "Grace Hopper", detail: "grace@example.com" }, { id: "5", name: "Linus Torvalds" }]} />,
  "comment-list": () => <CommentList className="w-full max-w-md" comments={[{ id: "1", author: "Ada Lovelace", text: "Does this work with server components?", postedAt: "1h", replies: [{ id: "2", author: "Alan Turing", text: "Yes, mark the parent as a client component.", postedAt: "40m", replies: [{ id: "3", author: "Ada Lovelace", text: "Great, thanks.", postedAt: "30m" }] }] }]} />,
  "transaction-list": () => <TransactionList className="w-full max-w-md" transactions={[{ id: "1", merchant: "Corner Cafe", category: "Food", amount: -4.5, date: "Today" }, { id: "2", merchant: "Salary", category: "Income", amount: 3200, date: "Today" }, { id: "3", merchant: "Metro card", category: "Transit", amount: -30, date: "Yesterday", pending: true }]} />,
  "file-list": () => <FilesDemo />,
  "queue-list": () => <QueueList className="w-full max-w-md" jobs={[{ id: "1", label: "Resize images", status: "active", detail: "42 of 120" }, { id: "2", label: "Send newsletter", status: "waiting" }, { id: "3", label: "Export report", status: "failed", detail: "Timed out" }, { id: "4", label: "Backup", status: "done" }]} onRetry={() => undefined} onCancel={() => undefined} />,
  "swipe-action-list": () => <SwipeActionList className="w-full max-w-sm" rows={[{ id: "1", title: "Invoice 204", subtitle: "Slide left or press" }, { id: "2", title: "Weekly digest", subtitle: "Newsletter" }, { id: "3", title: "Lunch plans", subtitle: "From Ada" }]} />,
  "pinned-list": () => <PinnedList className="w-full max-w-sm" defaultPinned={["b"]} items={[{ id: "a", title: "Design review", subtitle: "Thursday" }, { id: "b", title: "Launch checklist", subtitle: "Due soon" }, { id: "c", title: "Reading notes" }]} />,
  "selection-list": () => <SelectionList className="w-full max-w-sm" defaultValue={["a"]} items={[{ id: "a", title: "Quarterly report", subtitle: "PDF" }, { id: "b", title: "Team photo", subtitle: "PNG" }, { id: "c", title: "Budget", subtitle: "Sheet" }]} actions={[{ label: "Delete", onRun: () => undefined }]} />,
  "infinite-list": () => <Infinite />,
};
