# Gallery migration notes: Chat and support UI

Twelve chat/support components for `@goatui/react`. The gallery prims in this
space are claimed by other workers (faq-* with the Pricing/Testimonials/FAQ
worker, loader-typing with Loaders, support-ticket and nps-feedback forms with
Forms, ChatThread/CommentThread/NotificationFeed with Messaging,
ChatThreadCard/SocialPostCard with Cards, CommentComposer/ReplyContextBar/
EmojiReactionBar with Editor), so these are new designs in the package's
editorial card style.

## Components
SupportTicketCard, TicketThread, CannedRepliesPicker, TypingIndicator,
AgentStatusList, SatisfactionSurvey, HelpCenterResults, AnnouncementPopover,
LiveChatLauncher, OfflineMessageCard, VisitorInfoCard, ChatTranscriptCard.

## Wiring for the integrator
- Exports appended at the END of `packages/react/src/index.ts` under
  `// Gallery migration: Chat and support UI`:

```ts
export { SupportTicketCard, type SupportTicketCardProps, type SupportTicket, type TicketStatus, type TicketPriority } from "./components/support-ticket-card";
export { TicketThread, type TicketThreadProps, type TicketMessage, type TicketMessageRole } from "./components/ticket-thread";
export { CannedRepliesPicker, type CannedRepliesPickerProps, type CannedReply } from "./components/canned-replies-picker";
export { TypingIndicator, type TypingIndicatorProps } from "./components/typing-indicator";
export { AgentStatusList, type AgentStatusListProps, type SupportAgent, type AgentStatus } from "./components/agent-status-list";
export { SatisfactionSurvey, type SatisfactionSurveyProps, type SatisfactionResult } from "./components/satisfaction-survey";
export { HelpCenterResults, type HelpCenterResultsProps, type HelpArticle, type HelpResultGroup } from "./components/help-center-results";
export { AnnouncementPopover, type AnnouncementPopoverProps, type Announcement } from "./components/announcement-popover";
export { LiveChatLauncher, type LiveChatLauncherProps } from "./components/live-chat-launcher";
export { OfflineMessageCard, type OfflineMessageCardProps, type OfflineMessage } from "./components/offline-message-card";
export { VisitorInfoCard, type VisitorInfoCardProps, type VisitorInfo } from "./components/visitor-info-card";
export { ChatTranscriptCard, type ChatTranscriptCardProps } from "./components/chat-transcript-card";
```

- Docs entries: `app/docs/package/gallery-docs-chat-support.ts`
  (`GALLERY_DOCS_CHAT_SUPPORT`) - spread into the docs data like the other
  `GALLERY_DOCS_*` collections.
- Demos: `app/docs/package/gallery-demos-chat-support.tsx`
  (`GALLERY_DEMOS_CHAT_SUPPORT`) - keyed by slug, one per component.
- Tests: `packages/react/tests/chat-support-ui.test.tsx` (12 tests).

## Design decisions vs nearest neighbors
- TicketThread uses stacked email-style messages with a dashed internal-note
  style, deliberately not chat bubbles (ChatThread, Messaging worker).
- TypingIndicator is a chat bubble with animated dots plus an aria-live
  label; the Loaders worker's Typing is bare dots.
- SatisfactionSurvey is a five-face CSAT, not stars (StarRating), not NPS
  (nps-feedback form), not reactions (EmojiReactionBar). Faces are inline
  SVG strokes, no emoji font dependency.
- HelpCenterResults is category-grouped with view counts; ResultList
  (Search/filter worker) is flat.
- AnnouncementPopover is a What's-new panel; NotificationPopover (Popovers
  worker) is generic notifications, AnnouncementBanner/Bar are inline
  marketing banners.
- LiveChatLauncher opens a greeting panel, not a fan menu (SpeedDialFAB) or
  a morphing modal (MorphFabModal).
- No new icons: reuses BellIcon, XIcon, ClockIcon, FileIcon, CheckIcon,
  ArrowRightIcon. The launcher's bubble glyph is an inline SVG.

## Conventions followed
api-conventions.md: token-only Tailwind, forwardRef, cn() last, no any,
sample data as default props, motion-reduce guards via useReducedMotion,
tone tokens only (no palette colors).
