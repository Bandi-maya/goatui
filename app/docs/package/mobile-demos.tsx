"use client";

import * as React from "react";
import { Button, AppTabBar, FabSpeedDial, FloatingActionBar, LargeTitleHeader, MobileActionSheet, MobileBottomSheet, OfflineBannerWorker as OfflineBanner, OnboardingSplash, PermissionPromptSheet, PickerSheet, PullToRefresh, ScreenSkeleton, StickyCtaBar, SwipeCardStack } from "@goatui/react";

const frame = "relative h-[26rem] overflow-hidden rounded-lg border border-border bg-background";

function SheetDemo() {
  const [open, setOpen] = React.useState(true);
  return (
    <div className={frame}>
      <div className="p-4"><Button onClick={() => setOpen(true)}>Open sheet</Button></div>
      <MobileBottomSheet position="absolute" open={open} onOpenChange={setOpen} title="Filters" snapPoints={[50, 90]}>
        <p className="text-sm text-muted-foreground">Drag the handle down to close, or tap it to change height.</p>
      </MobileBottomSheet>
    </div>
  );
}

function ActionDemo() {
  const [open, setOpen] = React.useState(true);
  return (
    <div className={frame}>
      <div className="p-4"><Button onClick={() => setOpen(true)}>Open actions</Button></div>
      <MobileActionSheet position="absolute" open={open} onOpenChange={setOpen} title="Photo" actions={[{ id: "share", label: "Share" }, { id: "copy", label: "Copy link" }, { id: "del", label: "Delete", destructive: true }]} />
    </div>
  );
}

const trips = [
  { id: "a", city: "Lisbon", note: "Tram rides, custard tarts and sunset terraces.", price: "$420", days: "5 days" },
  { id: "b", city: "Kyoto", note: "Quiet temples, tea houses and night walks.", price: "$780", days: "7 days" },
  { id: "c", city: "Oaxaca", note: "Markets, mezcal and mole in every kitchen.", price: "$540", days: "6 days" },
];

function SwipeCardsDemo() {
  return (
    <SwipeCardStack
      className="mx-auto max-w-xs"
      cards={trips.map((t) => ({
        id: t.id,
        content: (
          <div className="flex h-full flex-col">
            <div className="grid h-28 place-items-center rounded-xl bg-muted text-3xl font-semibold text-muted-foreground">{t.city.slice(0, 2).toUpperCase()}</div>
            <h3 className="mt-3 text-lg font-semibold">{t.city}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{t.note}</p>
            <p className="mt-auto flex justify-between text-sm font-medium"><span>{t.days}</span><span>{t.price}</span></p>
          </div>
        ),
      }))}
    />
  );
}

const inbox = [
  { id: 1, who: "Asha Rao", text: "Lunch on Friday? I booked the corner table.", time: "9:41" },
  { id: 2, who: "Dev Patel", text: "Pushed the new build, tests are green.", time: "9:12" },
  { id: 3, who: "Mira Shah", text: "Invoice 214 is paid. Thanks!", time: "Mon" },
  { id: 4, who: "Noor Khan", text: "Photos from the trip are in the folder.", time: "Sun" },
];

function RefreshDemo() {
  const [n, setN] = React.useState(0);
  return (
    <PullToRefresh className="mx-auto h-72 max-w-xs overflow-hidden rounded-lg border border-border bg-card" onRefresh={() => new Promise<void>((r) => setTimeout(() => { setN((v) => v + 1); r(); }, 900))}>
      <p className="px-4 pt-3 text-xs text-muted-foreground">Updated {n === 0 ? "just now" : n + " times"}. Pull down to refresh.</p>
      <ul className="divide-y divide-border text-sm text-foreground">
        {inbox.map((m) => (
          <li key={m.id} className="flex items-start gap-3 px-4 py-3">
            <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold">{m.who.split(" ").map((p) => p[0]).join("")}</span>
            <span className="min-w-0 flex-1"><span className="flex justify-between"><b className="font-medium">{m.who}</b><span className="text-xs text-muted-foreground">{m.time}</span></span><span className="block truncate text-muted-foreground">{m.text}</span></span>
          </li>
        ))}
      </ul>
    </PullToRefresh>
  );
}

function PermissionDemo() {
  const [open, setOpen] = React.useState(true);
  return (
    <div className={frame}>
      <div className="p-4"><Button onClick={() => setOpen(true)}>Ask permission</Button></div>
      <PermissionPromptSheet position="absolute" open={open} onOpenChange={setOpen} permission="Notifications" onAllow={() => {}} reason="So you see replies as they arrive." benefits={["Replies", "Reminders"]} />
    </div>
  );
}

function PickerDemo() {
  const [open, setOpen] = React.useState(true);
  const [v, setV] = React.useState("new");
  return (
    <div className={frame}>
      <div className="p-4"><Button onClick={() => setOpen(true)}>Sort: {v}</Button></div>
      <PickerSheet position="absolute" open={open} onOpenChange={setOpen} title="Sort by" value={v} onValueChange={setV} options={[{ value: "new", label: "Newest" }, { value: "top", label: "Top rated" }, { value: "price", label: "Price", description: "Low to high" }]} />
    </div>
  );
}

export const MOBILE_DEMOS: Record<string, () => React.ReactElement> = {
  "mobile-bottom-sheet": () => <SheetDemo />,
  "mobile-action-sheet": () => <ActionDemo />,
  "pull-to-refresh": () => <RefreshDemo />,
  "swipe-card-stack": () => <SwipeCardsDemo />,
  "app-tab-bar": () => <AppTabBar defaultValue="home" items={[{ id: "home", label: "Home", icon: "H" }, { id: "search", label: "Search", icon: "S" }, { id: "inbox", label: "Inbox", icon: "I", badge: 3 }, { id: "me", label: "Me", icon: "M" }]} />,
  "floating-action-bar": () => <div className="relative h-40 rounded-lg border border-border"><FloatingActionBar visible position="absolute" summary="3 selected" onDismiss={() => {}} actions={[{ id: "move", label: "Move" }, { id: "del", label: "Delete", destructive: true }]} /></div>,
  "onboarding-splash": () => <OnboardingSplash className="mx-auto max-w-sm" slides={[{ id: "1", title: "Plan together", description: "Share lists with anyone." }, { id: "2", title: "Stay on track", description: "Reminders when it counts." }, { id: "3", title: "Ready", description: "Start in a minute." }]} />,
  "permission-prompt-sheet": () => <PermissionDemo />,
  "offline-banner": () => <div className="grid gap-2"><OfflineBanner offline onRetry={() => {}} /></div>,
  "screen-skeleton": () => <div className="grid gap-6 sm:grid-cols-2"><ScreenSkeleton variant="list" count={3} /><ScreenSkeleton variant="profile" /></div>,
  "fab-speed-dial": () => <div className="relative h-56 rounded-lg border border-border"><FabSpeedDial className="absolute bottom-4 right-4" defaultOpen actions={[{ id: "n", label: "New note", icon: "N" }, { id: "p", label: "Photo", icon: "P" }]} /></div>,
  "large-title-header": () => <div className="grid gap-3 sm:grid-cols-2"><LargeTitleHeader title="Inbox" collapsed={false} /><LargeTitleHeader title="Inbox" collapsed onBack={() => {}} /></div>,
  "picker-sheet": () => <PickerDemo />,
  "sticky-cta-bar": () => <StickyCtaBar position="sticky" label="Total" value="$48.00" ctaLabel="Pay now" />,
};
