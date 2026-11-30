import type { ComponentDoc } from "./components-data";

/** Gallery migration docs entries: Chat and support UI. */
export const GALLERY_DOCS_CHAT_SUPPORT: ComponentDoc[] = [
  {
    slug: "support-ticket-card",
    name: "SupportTicketCard",
    description: "Ticket summary card with status and priority pills, assignee and an open action.",
    usage: "import { SupportTicketCard } from \"@goatui/react\";\n\n<SupportTicketCard onOpen={(id) => console.log(id)} />",
    propsTitle: "SupportTicketCard",
    props: [
      {"name": "ticket", "type": "SupportTicket", "default": "sample ticket", "description": "Ticket as { id, subject, preview, status, priority, assignee, updated }."},
      {"name": "onOpen", "type": "(id: string) => void", "default": "-", "description": "Called when Open ticket is pressed."},
    ],
  },
  {
    slug: "ticket-thread",
    name: "TicketThread",
    description: "Email-style ticket conversation with customer, agent and dashed internal-note styling.",
    usage: "import { TicketThread } from \"@goatui/react\";\n\n<TicketThread />",
    propsTitle: "TicketThread",
    props: [
      {"name": "messages", "type": "TicketMessage[]", "default": "sample thread", "description": "Messages as { id, author, role, time, body }."},
      {"name": "title", "type": "string", "default": "\"Ticket #4821\"", "description": "Card heading."},
    ],
  },
  {
    slug: "canned-replies-picker",
    name: "CannedRepliesPicker",
    description: "Saved replies with search, tag chips and pick-to-insert.",
    usage: "import { CannedRepliesPicker } from \"@goatui/react\";\n\n<CannedRepliesPicker onPick={(r) => console.log(r.text)} />",
    propsTitle: "CannedRepliesPicker",
    props: [
      {"name": "replies", "type": "CannedReply[]", "default": "sample replies", "description": "Replies as { id, title, text, tag }."},
      {"name": "title", "type": "string", "default": "\"Saved replies\"", "description": "Card heading."},
      {"name": "onPick", "type": "(reply: CannedReply) => void", "default": "-", "description": "Called with the picked reply."},
    ],
  },
  {
    slug: "typing-indicator",
    name: "TypingIndicator",
    description: "Chat bubble with animated dots and an aria-live announcement of who is typing.",
    usage: "import { TypingIndicator } from \"@goatui/react\";\n\n<TypingIndicator name=\"Maya\" />",
    propsTitle: "TypingIndicator",
    props: [
      {"name": "name", "type": "string", "default": "\"Maya\"", "description": "Who is typing; used in the visible label and the status aria-label."},
    ],
  },
  {
    slug: "agent-status-list",
    name: "AgentStatusList",
    description: "Support agents with presence dots, active-chat counts and capacity bars.",
    usage: "import { AgentStatusList } from \"@goatui/react\";\n\n<AgentStatusList onSelect={(id) => console.log(id)} />",
    propsTitle: "AgentStatusList",
    props: [
      {"name": "agents", "type": "SupportAgent[]", "default": "sample agents", "description": "Agents as { id, name, status, activeChats, capacity }."},
      {"name": "title", "type": "string", "default": "\"Agents\"", "description": "Card heading."},
      {"name": "onSelect", "type": "(id: string) => void", "default": "-", "description": "Called when an agent row is pressed."},
    ],
  },
  {
    slug: "satisfaction-survey",
    name: "SatisfactionSurvey",
    description: "Five-face CSAT survey with an optional comment and a thanks state.",
    usage: "import { SatisfactionSurvey } from \"@goatui/react\";\n\n<SatisfactionSurvey onSubmit={(r) => console.log(r)} />",
    propsTitle: "SatisfactionSurvey",
    props: [
      {"name": "title", "type": "string", "default": "\"How did we do?\"", "description": "Card heading."},
      {"name": "question", "type": "string", "default": "\"Rate this conversation\"", "description": "Subtitle and radiogroup label."},
      {"name": "onSubmit", "type": "(result: { rating: number; comment: string }) => void", "default": "-", "description": "Called on send; the card then shows a thanks state."},
    ],
  },
  {
    slug: "help-center-results",
    name: "HelpCenterResults",
    description: "Category-grouped help results with query highlighting and view counts.",
    usage: "import { HelpCenterResults } from \"@goatui/react\";\n\n<HelpCenterResults query=\"invoice\" onOpen={(id) => console.log(id)} />",
    propsTitle: "HelpCenterResults",
    props: [
      {"name": "query", "type": "string", "default": "\"invoice\"", "description": "The searched term; matched text is highlighted."},
      {"name": "groups", "type": "HelpResultGroup[]", "default": "sample groups", "description": "Categories with articles { id, title, path, views }."},
      {"name": "title", "type": "string", "default": "\"Help center\"", "description": "Card heading."},
      {"name": "onOpen", "type": "(id: string) => void", "default": "-", "description": "Called when an article is opened."},
    ],
  },
  {
    slug: "announcement-popover",
    name: "AnnouncementPopover",
    description: "Bell button with an unread badge and a What's-new panel with mark-all-read.",
    usage: "import { AnnouncementPopover } from \"@goatui/react\";\n\n<AnnouncementPopover onChange={(read) => console.log(read)} />",
    propsTitle: "AnnouncementPopover",
    props: [
      {"name": "announcements", "type": "Announcement[]", "default": "sample notes", "description": "Items as { id, title, body, date, cta? }."},
      {"name": "onChange", "type": "(readIds: string[]) => void", "default": "-", "description": "Called with all ids after mark-all-read."},
    ],
  },
  {
    slug: "live-chat-launcher",
    name: "LiveChatLauncher",
    description: "Floating chat bubble with an unread badge that opens a greeting panel.",
    usage: "import { LiveChatLauncher } from \"@goatui/react\";\n\n<LiveChatLauncher onStart={() => console.log(\"start\")} />",
    propsTitle: "LiveChatLauncher",
    props: [
      {"name": "unread", "type": "number", "default": "1", "description": "Badge count shown until the launcher is opened."},
      {"name": "agents", "type": "string[]", "default": "3 sample agents", "description": "Names shown as an avatar stack with an online count."},
      {"name": "replyTime", "type": "string", "default": "\"~5 min\"", "description": "Expected reply time note."},
      {"name": "onStart", "type": "() => void", "default": "-", "description": "Called when Start chat is pressed."},
    ],
  },
  {
    slug: "offline-message-card",
    name: "OfflineMessageCard",
    description: "Away card with validated leave-a-message fields and a sent state.",
    usage: "import { OfflineMessageCard } from \"@goatui/react\";\n\n<OfflineMessageCard onSend={(m) => console.log(m)} />",
    propsTitle: "OfflineMessageCard",
    props: [
      {"name": "title", "type": "string", "default": "\"We're away right now\"", "description": "Card heading."},
      {"name": "backAt", "type": "string", "default": "\"back at 9:00 IST\"", "description": "When the team returns."},
      {"name": "onSend", "type": "(message: { email: string; message: string }) => void", "default": "-", "description": "Called after the email and message validate."},
    ],
  },
  {
    slug: "visitor-info-card",
    name: "VisitorInfoCard",
    description: "Agent-side visitor context: location, browser, current page, visits and last seen.",
    usage: "import { VisitorInfoCard } from \"@goatui/react\";\n\n<VisitorInfoCard />",
    propsTitle: "VisitorInfoCard",
    props: [
      {"name": "visitor", "type": "VisitorInfo", "default": "sample visitor", "description": "Visitor as { name, location, browser, currentPage, visits, lastSeen }."},
      {"name": "title", "type": "string", "default": "\"Visitor\"", "description": "Small label under the name."},
    ],
  },
  {
    slug: "chat-transcript-card",
    name: "ChatTranscriptCard",
    description: "Email-the-transcript card with validation and a sent confirmation.",
    usage: "import { ChatTranscriptCard } from \"@goatui/react\";\n\n<ChatTranscriptCard onSend={(email) => console.log(email)} />",
    propsTitle: "ChatTranscriptCard",
    props: [
      {"name": "messageCount", "type": "number", "default": "14", "description": "Messages in the transcript."},
      {"name": "title / subtitle", "type": "string", "default": "\"Chat transcript\" / \"This conversation\"", "description": "Card heading text."},
      {"name": "onSend", "type": "(email: string) => void", "default": "-", "description": "Called with the validated email."},
    ],
  },
];
