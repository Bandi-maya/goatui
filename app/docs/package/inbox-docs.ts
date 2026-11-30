import type { ComponentDoc, PropRow } from "./components-data";

const cls: PropRow = { name: "className", type: "string", default: "-", description: "Merged last, so overrides win." };

export const INBOX_DOCS: ComponentDoc[] = [
  {
    slug: "notification-list-item",
    name: "NotificationListItem",
    description: "One notification with an unread dot, title, description, time and optional action buttons. Unread is also spoken.",
    usage: `import { NotificationListItem } from "@goatui/react";

<NotificationListItem unread title="New comment" description="Asha replied" time="5m" actions={[{ id: "r", label: "Reply", primary: true }]} />`,
    propsTitle: "NotificationListItem",
    props: [
      { name: "title / description", type: "ReactNode", default: "-", description: "Text." },
      { name: "time", type: "string", default: "-", description: "Time text." },
      { name: "unread", type: "boolean", default: "false", description: "Shows the dot and bolder title." },
      { name: "leading", type: "ReactNode", default: "-", description: "Icon or avatar." },
      { name: "actions", type: "NotificationAction[]", default: "-", description: "Buttons with id, label, primary, onSelect." },
      { name: "onOpen", type: "() => void", default: "-", description: "Makes the text a button." },
      { name: "onToggleRead", type: "() => void", default: "-", description: "Adds Mark as read or unread." },
      cls,
    ],
  },
  {
    slug: "notification-day-group",
    name: "NotificationDayGroup",
    description: "A day heading over a list of notifications, with an unread count and Mark all read.",
    usage: `import { NotificationDayGroup } from "@goatui/react";

<NotificationDayGroup label="Today" unreadCount={3} onMarkAllRead={markAll}>{items}</NotificationDayGroup>`,
    propsTitle: "NotificationDayGroup",
    props: [
      { name: "label", type: "string", default: "-", description: "Day text." },
      { name: "unreadCount", type: "number", default: "0", description: "Shows a count and enables the button." },
      { name: "onMarkAllRead", type: "() => void", default: "-", description: "Called by Mark all read." },
      { name: "markAllLabel", type: "string", default: "\"Mark all read\"", description: "Button text." },
      cls,
    ],
  },
  {
    slug: "channel-preference-row",
    name: "ChannelPreferenceRow",
    description: "One row of a preferences matrix: what the alert is, then a switch per channel. Each switch is named by both.",
    usage: `import { ChannelPreferenceRow } from "@goatui/react";

<ChannelPreferenceRow label="Mentions" channels={[{ id: "email", label: "Email" }, { id: "push", label: "Push" }]} defaultValue={{ email: true }} />`,
    propsTitle: "ChannelPreferenceRow",
    props: [
      { name: "label / description", type: "string", default: "-", description: "Alert name and help." },
      { name: "channels", type: "PreferenceChannel[]", default: "-", description: "Channels with id, label, disabled." },
      { name: "value / defaultValue", type: "Record<string, boolean>", default: "{}", description: "Controlled or initial state." },
      { name: "onChannelChange", type: "(id, on, next) => void", default: "-", description: "Called on toggle." },
      { name: "showChannelLabels", type: "boolean", default: "true", description: "Names above each switch." },
      cls,
    ],
  },
  {
    slug: "quiet-hours-row",
    name: "QuietHoursRow",
    description: "Switch and two time fields for do-not-disturb hours. Times are disabled while off.",
    usage: `import { QuietHoursRow } from "@goatui/react";

<QuietHoursRow defaultValue={{ enabled: true, from: "22:00", to: "07:00" }} onValueChange={save} />`,
    propsTitle: "QuietHoursRow",
    props: [
      { name: "value / defaultValue", type: "QuietHours", default: "off, 22:00 to 07:00", description: "enabled, from and to (HH:MM)." },
      { name: "onValueChange", type: "(value: QuietHours) => void", default: "-", description: "Called on change." },
      { name: "label / description", type: "string", default: "defaults", description: "Copy." },
      cls,
    ],
  },
  {
    slug: "inbox-message-row",
    name: "InboxMessageRow",
    description: "Message row with swipe actions. Drag sideways or use the arrow keys to reveal action buttons.",
    usage: `import { InboxMessageRow } from "@goatui/react";

<InboxMessageRow sender="Asha" subject="Lunch?" unread endActions={[{ id: "del", label: "Delete", tone: "destructive" }]} />`,
    propsTitle: "InboxMessageRow",
    props: [
      { name: "sender / subject / preview / time", type: "string", default: "-", description: "Row text." },
      { name: "unread", type: "boolean", default: "false", description: "Dot and bold text." },
      { name: "startActions", type: "InboxSwipeAction[]", default: "-", description: "Shown after swiping right." },
      { name: "endActions", type: "InboxSwipeAction[]", default: "-", description: "Shown after swiping left." },
      { name: "onOpen", type: "() => void", default: "-", description: "Row click." },
      { name: "actionWidth", type: "number", default: "76", description: "Width per action in px." },
      cls,
    ],
  },
  {
    slug: "thread-pane-header",
    name: "ThreadPaneHeader",
    description: "Header over an open message thread: back button, subject, participants, labels and actions.",
    usage: `import { ThreadPaneHeader } from "@goatui/react";

<ThreadPaneHeader subject="Q4 plan" participants="Asha and Sam" messageCount={6} onBack={back} />`,
    propsTitle: "ThreadPaneHeader",
    props: [
      { name: "subject", type: "string", default: "-", description: "Thread title." },
      { name: "participants", type: "string", default: "-", description: "Who is in it." },
      { name: "messageCount", type: "number", default: "-", description: "Message total." },
      { name: "labels", type: "ThreadLabel[]", default: "-", description: "Small tags." },
      { name: "actions", type: "ThreadAction[]", default: "-", description: "Buttons." },
      { name: "onBack", type: "() => void", default: "-", description: "Shows a back button." },
      cls,
    ],
  },
  {
    slug: "empty-inbox-state",
    name: "EmptyInboxState",
    description: "Inbox zero state with a message, an optional tip and an action.",
    usage: `import { EmptyInboxState } from "@goatui/react";

<EmptyInboxState tip="Press E to archive a message." />`,
    propsTitle: "EmptyInboxState",
    props: [
      { name: "title / description", type: "ReactNode", default: "defaults", description: "Copy." },
      { name: "tip", type: "ReactNode", default: "-", description: "Quiet tip box." },
      { name: "action", type: "ReactNode", default: "-", description: "Button or link." },
      cls,
    ],
  },
  {
    slug: "snooze-picker-body",
    name: "SnoozePickerBody",
    description: "Content for a snooze popover: preset times, then a custom date and time. Place it in any popover or sheet.",
    usage: `import { SnoozePickerBody } from "@goatui/react";

<SnoozePickerBody presets={[{ id: "later", label: "Later today", hint: "6:00 PM" }]} onSnooze={snooze} />`,
    propsTitle: "SnoozePickerBody",
    props: [
      { name: "presets", type: "SnoozePreset[]", default: "-", description: "Presets with id, label, hint." },
      { name: "onSnooze", type: "(choice: SnoozeChoice) => void", default: "-", description: "Preset id or custom date and time." },
      { name: "title", type: "string", default: "\"Snooze until\"", description: "Heading." },
      { name: "noCustom", type: "boolean", default: "false", description: "Hide the custom form." },
      { name: "minDate", type: "string", default: "-", description: "Earliest custom date." },
      cls,
    ],
  },
  {
    slug: "digest-summary-card",
    name: "DigestSummaryCard",
    description: "Summary card for a daily or weekly digest: stats with change, short highlights and an open button.",
    usage: `import { DigestSummaryCard } from "@goatui/react";

<DigestSummaryCard title="Weekly digest" stats={[{ label: "Messages", value: "128", delta: "+12%", direction: "up" }]} />`,
    propsTitle: "DigestSummaryCard",
    props: [
      { name: "title / period", type: "string", default: "-", description: "Heading and range." },
      { name: "stats", type: "DigestStat[]", default: "-", description: "Stats with label, value, delta, direction." },
      { name: "highlights", type: "DigestHighlight[]", default: "-", description: "Short lines." },
      { name: "onOpen / openLabel", type: "() => void / string", default: "- / \"Open full digest\"", description: "Link button." },
      cls,
    ],
  },
  {
    slug: "mention-chip",
    name: "MentionChip",
    description: "Inline @mention. A mention of the current user is stronger and read out as you. Becomes a button with a handler.",
    usage: `import { MentionChip } from "@goatui/react";

<p>Thanks <MentionChip name="asha" /> and <MentionChip name="bandi" self />.</p>`,
    propsTitle: "MentionChip",
    props: [
      { name: "name", type: "string", default: "-", description: "Name without the @." },
      { name: "self", type: "boolean", default: "false", description: "Mention of the current user." },
      { name: "onClick", type: "() => void", default: "-", description: "Renders a button." },
      cls,
    ],
  },
  {
    slug: "notification-bell",
    name: "NotificationBell",
    description: "Bell button with an unread count badge and an optional pulse. The accessible name carries the count.",
    usage: `import { NotificationBell } from "@goatui/react";

<NotificationBell count={3} pulse onClick={openTray} />`,
    propsTitle: "NotificationBell",
    props: [
      { name: "count", type: "number", default: "0", description: "Unread count. 0 hides the badge." },
      { name: "max", type: "number", default: "99", description: "Shows 99+ above this." },
      { name: "pulse", type: "boolean", default: "false", description: "Ping ring while unread. Hidden under reduced motion." },
      { name: "aria-label", type: "string", default: "Notifications, n unread", description: "Override the name." },
      cls,
    ],
  },
  {
    slug: "inbox-filter-tabs",
    name: "InboxFilterTabs",
    description: "Filter tabs for an inbox, each with a count pill. Arrow keys, Home and End move between tabs.",
    usage: `import { InboxFilterTabs } from "@goatui/react";

<InboxFilterTabs tabs={[{ id: "all", label: "All", count: 24 }, { id: "unread", label: "Unread", count: 3 }]} onValueChange={setFilter} />`,
    propsTitle: "InboxFilterTabs",
    props: [
      { name: "tabs", type: "InboxFilterTab[]", default: "-", description: "Tabs with id, label, count." },
      { name: "value / defaultValue", type: "string", default: "first", description: "Selected id." },
      { name: "onValueChange", type: "(id: string) => void", default: "-", description: "Called on change." },
      { name: "label", type: "string", default: "\"Filter messages\"", description: "Accessible name." },
      cls,
    ],
  },
];
