"use client";

import { useState, type ComponentProps, type ReactNode } from "react";
import { ChatThread, CommentThread, NotificationFeed, ProfileCard, SearchBar, type CommentItem } from "../../../packages/react/src";

type ChatMessage = ComponentProps<typeof ChatThread>["messages"][number];

function ChatDemo() {
  const [msgs, setMsgs] = useState<ChatMessage[]>([
    { id: "1", from: "them", text: "Does the new modal ship today?" },
    { id: "2", from: "me", text: "Yes. Registry entry and docs are in.", time: "9:41" },
  ]);
  return <ChatThread messages={msgs} typing onSend={(text) => setMsgs((m) => [...m, { id: String(m.length + 1), from: "me", text }])} />;
}

function CommentDemo() {
  const [items, setItems] = useState<CommentItem[]>([
    { id: "1", author: "Meera Iyer", time: "2h ago", body: "The tooltip delay feels right at 150ms." },
    { id: "2", author: "Vikram Shah", time: "1h ago", body: "Agreed. Focus rings check out too." },
  ]);
  return <CommentThread comments={items} onPost={(text) => setItems((c) => [...c, { id: String(c.length + 1), author: "You", time: "now", body: text }])} />;
}

/** Live examples for the messaging docs pages. */
export const MESSAGING_DEMOS: Record<string, () => ReactNode> = {
  "chat-thread": () => <div className="mx-auto max-w-md"><ChatDemo /></div>,
  "comment-thread": () => <div className="mx-auto max-w-md"><CommentDemo /></div>,
  "notification-feed": () => (
    <div className="mx-auto max-w-md">
      <NotificationFeed
        items={[
          { id: "1", actor: "Ada", text: "merged the navbar batch", time: "9m", group: "Today" },
          { id: "2", actor: "GoatUI", text: "Catalog passed 600 components", time: "1h", group: "Today" },
          { id: "3", actor: "Meera", text: "commented on modal: delay feels right", time: "2h", group: "Today", read: true },
        ]}
      />
    </div>
  ),
  "profile-card": () => <ProfileCard name="Bandi Maya" tagline="Builds GOAT UI" stats={[{ label: "Components", value: "86" }, { label: "Themes", value: "18" }, { label: "Followers", value: "1.2k" }]} />,
  "search-bar": () => <div className="mx-auto max-w-md"><SearchBar placeholder="Search components" /></div>,
};
