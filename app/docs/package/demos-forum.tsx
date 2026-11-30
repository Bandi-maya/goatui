"use client";

import * as React from "react";
import {
  AnswerDraftFooter, AnswerRow, BountyBadge, DuplicateQuestionBanner, ModActionRow, QuestionCard, QuestionSortTabs, ReplyNestRow, ReputationBadge,
  TagSubscribeChip, UserMiniCard, VoteColumn,
} from "@goatui/react";

const Mod = () => { const [last, setLast] = React.useState("No action yet"); return <div className="flex w-full max-w-xl flex-col gap-2 pb-40"><ModActionRow target="Question by Ana Ruiz" status="3 flags, posted 2 h ago" actions={[{ id: "close", label: "Close as duplicate" }, { id: "lock", label: "Lock thread" }, { id: "hide", label: "Hide post", disabled: true }, { id: "del", label: "Delete", destructive: true }]} onAction={(id) => setLast(`Chose ${id}`)} /><p className="text-xs text-muted-foreground">{last}</p></div>; };
const Nest = () => <div className="flex w-full max-w-xl flex-col gap-3"><ReplyNestRow author="Lee" posted="3 h ago" body="Debounce the handler, not the state setter." replyCount={2} onReply={() => undefined} /><ReplyNestRow depth={1} author="Ana" posted="2 h ago" body="That fixed it, thanks." onReply={() => undefined} /><ReplyNestRow depth={2} author="Lee" posted="1 h ago" body="Glad it worked." /><ReplyNestRow depth={0} defaultCollapsed author="Sam" posted="1 h ago" body="Hidden." replyCount={4} /></div>;
const Draft = () => { const [n, setN] = React.useState(12); return <div className="flex w-full max-w-xl flex-col gap-2"><label className="text-xs text-muted-foreground" htmlFor="ad">Your answer</label><textarea id="ad" rows={3} onChange={(e) => setN(e.target.value.length)} defaultValue="Short draft" className="rounded-md border border-border bg-card p-2 text-sm text-foreground" /><AnswerDraftFooter length={n} savedText="Draft saved 2 min ago" onDiscard={() => undefined} /></div>; };
const Dup = () => { const [show, setShow] = React.useState(true); return show ? <DuplicateQuestionBanner suggestions={[{ id: "a", title: "How to debounce a search input in React hooks", votes: 142, answered: true }, { id: "b", title: "Throttle versus debounce for scroll", votes: 31 }]} onDismiss={() => setShow(false)} onAskAnyway={() => setShow(false)} /> : <p className="text-sm text-muted-foreground">Banner dismissed.</p>; };

export const FORUM_DEMOS: Record<string, () => React.ReactElement> = {
  "question-card": () => <div className="flex w-full max-w-xl flex-col gap-2"><QuestionCard title="How do I debounce a search input in React?" excerpt="I call the API on every keystroke and it hammers the server. What is the usual way to wait until typing stops?" votes={24} answers={3} views={1800} answered tags={["react", "hooks"]} author="Ana" asked="2 h ago" /><QuestionCard title="Why does my effect run twice?" votes={2} answers={0} views={64} tags={["react"]} author="Lee" asked="20 min ago" /></div>,
  "answer-row": () => <div className="flex w-full max-w-xl flex-col gap-2"><AnswerRow accepted author="Sam Kay" posted="1 d ago" votes={31} body={"Wrap the handler in a debounce and keep the timer in a ref.\nClear it on unmount."} /><AnswerRow canAccept author="Lee Park" posted="5 h ago" votes={4} body="You can also use a library hook if you do not want to manage the timer." /></div>,
  "vote-column": () => <div className="flex gap-6"><VoteColumn count={24} noun="question" /><VoteColumn count={3} noun="answer" defaultValue="up" /></div>,
  "tag-subscribe-chip": () => <div className="flex flex-wrap gap-2"><TagSubscribeChip tag="react" followers={1200} defaultSubscribed /><TagSubscribeChip tag="hooks" followers={430} /><TagSubscribeChip tag="css" /></div>,
  "reputation-badge": () => <div className="flex flex-wrap gap-2"><ReputationBadge points={40} /><ReputationBadge points={320} /><ReputationBadge points={2400} /><ReputationBadge points={12800} /></div>,
  "reply-nest-row": () => <Nest />,
  "mod-action-row": () => <Mod />,
  "duplicate-question-banner": () => <Dup />,
  "bounty-badge": () => <div className="flex flex-wrap gap-2"><BountyBadge points={100} daysLeft={5} /><BountyBadge points={50} daysLeft={1} /><BountyBadge points={50} awarded /></div>,
  "question-sort-tabs": () => <QuestionSortTabs defaultValue="top" options={[{ id: "newest", label: "Newest", count: 128 }, { id: "top", label: "Top" }, { id: "unanswered", label: "Unanswered", count: 14 }]} />,
  "answer-draft-footer": () => <Draft />,
  "user-mini-card": () => <UserMiniCard name="Ana Ruiz" handle="ana" points={2400} answers={84} acceptRate={0.62} memberSince="2021" onFollowChange={() => undefined} />,
};
