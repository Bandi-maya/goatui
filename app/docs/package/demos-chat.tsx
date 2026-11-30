"use client";

import * as React from "react";
import {
  AttachmentChipRow, ConversationRow, DateDividerPill, EmojiSearchPanel, MessageBubbleGroup, PinnedMessageBanner, ReactionBar, ReadTicks,
  ReplyPreviewStrip, ThreadHeader, TypingIndicator, VoiceNoteBubble,
} from "@goatui/react";
import type { ChipAttachment } from "@goatui/react";

const BARS = [0.3, 0.5, 0.8, 0.4, 0.9, 0.6, 0.3, 0.7, 1, 0.5, 0.4, 0.8, 0.6, 0.3, 0.5, 0.9, 0.7, 0.4, 0.3, 0.6, 0.8, 0.5, 0.3, 0.4];
const Voice = () => { const [p, setP] = React.useState(0.3), [on, setOn] = React.useState(false); return <div className="flex w-full max-w-sm flex-col gap-2"><VoiceNoteBubble bars={BARS} duration={42} progress={p} playing={on} onPlayToggle={() => setOn((x) => !x)} onSeek={setP} /><VoiceNoteBubble own bars={BARS} duration={18} progress={0} /></div>; };
const Chips = () => { const [i, setI] = React.useState<readonly ChipAttachment[]>([{ id: "a", name: "Menu-final.pdf", kind: "file", size: "1.2 MB" }, { id: "b", name: "Beach.jpg", kind: "image", size: "3.4 MB" }, { id: "c", name: "Voice 0412.m4a", kind: "audio", size: "210 KB" }]); return <AttachmentChipRow className="w-full max-w-md" items={i} onRemove={(id) => setI((x) => x.filter((k) => k.id !== id))} />; };
const EMOJI = [{ symbol: "\u{1F600}", name: "Grinning face", keywords: ["happy", "smile"] }, { symbol: "\u{1F602}", name: "Laughing tears", keywords: ["funny", "lol"] }, { symbol: "\u{1F60D}", name: "Heart eyes", keywords: ["love"] }, { symbol: "\u{1F44D}", name: "Thumbs up", keywords: ["yes", "ok"] }, { symbol: "\u{1F64F}", name: "Folded hands", keywords: ["please", "thanks"] }, { symbol: "\u{1F389}", name: "Party popper", keywords: ["celebrate"] }, { symbol: "\u{1F525}", name: "Fire", keywords: ["hot"] }, { symbol: "\u{1F622}", name: "Crying face", keywords: ["sad"] }, { symbol: "\u{1F436}", name: "Dog face", keywords: ["pet"] }, { symbol: "\u{1F355}", name: "Pizza", keywords: ["food"] }, { symbol: "\u2764\uFE0F", name: "Red heart", keywords: ["love"] }, { symbol: "\u{1F680}", name: "Rocket", keywords: ["launch"] }];
const Thread = () => <div className="flex w-full max-w-md flex-col gap-3"><div className="overflow-hidden rounded-md border border-border"><ThreadHeader name="Sam Kay" presence="online" detail="typing" onBack={() => undefined} /><PinnedMessageBanner pins={[{ id: "a", author: "Sam", text: "Dinner is at 7 at the corner place" }, { id: "b", author: "Lee", text: "Bring the printed tickets" }]} /></div></div>;

export const CHAT_DEMOS: Record<string, () => React.ReactElement> = {
  "message-bubble-group": () => <div className="flex w-full max-w-md flex-col gap-3"><MessageBubbleGroup author="Sam" messages={[{ id: "a", text: "Are you free later?" }, { id: "b", text: "Thinking about the new place by the river.", time: "09:40" }]} /><MessageBubbleGroup own messages={[{ id: "c", text: "Yes!" }, { id: "d", text: "What time?", time: "09:41" }]} status={<ReadTicks status="read" showLabel />} /></div>,
  "typing-indicator": () => <TypingIndicator names={["Sam"]} />,
  "reaction-bar": () => <ReactionBar defaultValue={["heart"]} options={[{ id: "up", symbol: "\u{1F44D}", label: "Thumbs up" }, { id: "heart", symbol: "\u2764\uFE0F", label: "Heart" }, { id: "laugh", symbol: "\u{1F602}", label: "Laughing" }, { id: "wow", symbol: "\u{1F62E}", label: "Surprised" }, { id: "sad", symbol: "\u{1F622}", label: "Sad" }, { id: "pray", symbol: "\u{1F64F}", label: "Thanks" }]} />,
  "reply-preview-strip": () => <ReplyPreviewStrip className="w-full max-w-md" author="Sam" kind="Photo" text="See you at 6 by the bridge" onCancel={() => undefined} />,
  "voice-note-bubble": () => <Voice />,
  "read-ticks": () => <div className="flex flex-col gap-2"><ReadTicks status="sending" showLabel /><ReadTicks status="sent" showLabel /><ReadTicks status="delivered" showLabel /><ReadTicks status="read" showLabel /></div>,
  "conversation-row": () => <div className="flex w-full max-w-sm flex-col"><ConversationRow selected name="Sam Kay" preview="On my way, 5 minutes" time="09:41" unread={3} /><ConversationRow name="Book club" preview="Lee: Chapter 4 on Friday?" time="Yesterday" pinned /><ConversationRow name="Priya Nair" preview="Thanks!" time="Mon" muted unread={128} /></div>,
  "attachment-chip-row": () => <Chips />,
  "emoji-search-panel": () => <EmojiSearchPanel emojis={EMOJI} recent={["\u{1F44D}", "\u{1F602}"]} />,
  "thread-header": () => <Thread />,
  "pinned-message-banner": () => <PinnedMessageBanner className="w-full max-w-md rounded-md border" pins={[{ id: "a", author: "Sam", text: "Dinner is at 7 at the corner place" }, { id: "b", author: "Lee", text: "Bring the printed tickets" }, { id: "c", author: "Ana", text: "Parking is on Mill Street" }]} onUnpin={() => undefined} />,
  "date-divider-pill": () => { const n = new Date(); const d = (k: number) => new Date(n.getFullYear(), n.getMonth(), n.getDate() - k); return <div className="flex w-full max-w-md flex-col gap-4"><DateDividerPill date={d(0)} /><DateDividerPill date={d(1)} /><DateDividerPill date={d(3)} /><DateDividerPill date={d(40)} /></div>; },
};
