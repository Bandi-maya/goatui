"use client";

import * as React from "react";
import { Button, ChannelPreferenceRow, DigestSummaryCardWorker as DigestSummaryCard, EmptyInboxStateWorker as EmptyInboxState, InboxFilterTabs, InboxMessageRow, MentionChip, NotificationBell, NotificationDayGroup, NotificationListItem, QuietHoursRow, SnoozePickerBody, ThreadPaneHeader } from "@goatui/react";

function ItemsDemo() {
  const [items, setItems] = React.useState([
    { id: "1", title: "Asha replied to your comment", description: "Looks good, shipping it Friday.", time: "5m", unread: true },
    { id: "2", title: "Invoice 1042 paid", description: "Acme Ltd paid $1,200.", time: "2h", unread: true },
    { id: "3", title: "Weekly report ready", description: "Your report for Nov 16 to 22 is ready.", time: "Yesterday", unread: false },
  ]);
  const flip = (id: string) => setItems((l) => l.map((i) => (i.id === id ? { ...i, unread: !i.unread } : i)));
  return (
    <div className="grid max-w-lg gap-2">
      {items.map((i, k) => <NotificationListItem key={i.id} {...i} onToggleRead={() => flip(i.id)} actions={k === 0 ? [{ id: "r", label: "Reply", primary: true }, { id: "v", label: "View" }] : undefined} />)}
    </div>
  );
}
function GroupDemo() {
  const [unread, setUnread] = React.useState(2);
  return (
    <NotificationDayGroup className="max-w-lg" label="Today" unreadCount={unread} onMarkAllRead={() => setUnread(0)}>
      <NotificationListItem unread={unread > 0} title="Sam mentioned you" description="in Q4 launch plan" time="10m" />
      <NotificationListItem unread={unread > 1} title="Build finished" description="main passed in 4m 12s" time="1h" />
      <NotificationListItem title="Backup completed" time="3h" />
    </NotificationDayGroup>
  );
}
function PrefsDemo() {
  const ch = [{ id: "email", label: "Email" }, { id: "push", label: "Push" }, { id: "sms", label: "SMS" }];
  return (
    <div className="max-w-xl">
      <ChannelPreferenceRow label="Mentions" description="When someone @mentions you" channels={ch} defaultValue={{ email: true, push: true }} />
      <ChannelPreferenceRow label="Comments" description="Replies to your threads" channels={ch} defaultValue={{ email: true }} />
      <ChannelPreferenceRow label="Billing" description="Invoices and failed payments" channels={ch} defaultValue={{ email: true, sms: true }} />
    </div>
  );
}
function SwipeDemo() {
  return (
    <div className="grid max-w-md gap-2">
      <InboxMessageRow sender="Asha Rao" subject="Lunch on Friday?" preview="Are you free around 1 pm? I booked a table." time="9:41" unread
        startActions={[{ id: "a", label: "Archive", tone: "success" }]} endActions={[{ id: "s", label: "Snooze", tone: "warning" }, { id: "d", label: "Delete", tone: "destructive" }]} />
      <InboxMessageRow sender="Billing" subject="Invoice 1042 paid" preview="Thanks for your payment of $1,200." time="Mon" endActions={[{ id: "d", label: "Delete", tone: "destructive" }]} />
      <p className="text-xs text-muted-foreground">Drag a row sideways, or focus it and press an arrow key.</p>
    </div>
  );
}

export const INBOX_DEMOS: Record<string, () => React.ReactElement> = {
  "notification-list-item": () => <ItemsDemo />,
  "notification-day-group": () => <GroupDemo />,
  "channel-preference-row": () => <PrefsDemo />,
  "quiet-hours-row": () => <QuietHoursRow className="max-w-2xl" defaultValue={{ enabled: true, from: "22:00", to: "07:00" }} />,
  "inbox-message-row": () => <SwipeDemo />,
  "thread-pane-header": () => <ThreadPaneHeader className="max-w-xl rounded-lg border" subject="Q4 launch plan" participants="Asha, Sam and 2 others" messageCount={6} onBack={() => {}} labels={[{ id: "a", label: "Work" }, { id: "b", label: "Launch" }]} actions={[{ id: "ar", label: "Archive" }, { id: "sn", label: "Snooze" }]} />,
  "empty-inbox-state": () => <EmptyInboxState className="max-w-sm" tip="Press E to archive a message from the keyboard." action={<Button size="sm" variant="outline">Compose</Button>} />,
  "snooze-picker-body": () => <SnoozePickerBody presets={[{ id: "later", label: "Later today", hint: "6:00 PM" }, { id: "tom", label: "Tomorrow", hint: "8:00 AM" }, { id: "wknd", label: "This weekend", hint: "Sat, 9:00 AM" }, { id: "next", label: "Next week", hint: "Mon, 8:00 AM" }]} onSnooze={() => {}} />,
  "digest-summary-card": () => <DigestSummaryCard className="max-w-md" title="Weekly digest" period="Week of Nov 23" stats={[{ label: "Messages", value: "128", delta: "+12%", direction: "up" }, { label: "Replies", value: "41", delta: "-5%", direction: "down" }, { label: "Mentions", value: "9", delta: "same", direction: "flat" }]} highlights={[{ id: "1", text: "Asha mentioned you in Q4 plan" }, { id: "2", text: "3 threads waiting on your reply" }]} onOpen={() => {}} />,
  "mention-chip": () => <p className="max-w-sm text-sm">Thanks <MentionChip name="asha" /> and <MentionChip name="sam" onClick={() => {}} />, can <MentionChip name="bandi" self /> review this today?</p>,
  "notification-bell": () => <div className="flex items-center gap-4"><NotificationBell /><NotificationBell count={3} pulse /><NotificationBell count={42} /><NotificationBell count={250} /></div>,
  "inbox-filter-tabs": () => <InboxFilterTabs className="max-w-md" tabs={[{ id: "all", label: "All", count: 24 }, { id: "unread", label: "Unread", count: 3 }, { id: "mentions", label: "Mentions", count: 2 }, { id: "snoozed", label: "Snoozed" }]} defaultValue="unread" />,
};
