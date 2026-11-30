"use client";

import * as React from "react";
import { Button, CartBottomBar, CenterActionNav, DateWheel, MobileSearch, PullDownMenu, ShareActionsSheet, SnackbarStack, StepHeader, StoryViewer, SwipeDeleteRow, SwipePager } from "@goatui/react";

const frame = "relative h-[26rem] overflow-hidden rounded-lg border border-border bg-background";

function SwipeDeleteDemo() {
  const [rows, setRows] = React.useState(["Invoice 214", "Invoice 215", "Invoice 216"]);
  return (
    <div className="mx-auto grid max-w-xs gap-2">
      {rows.map((r) => (
        <SwipeDeleteRow key={r} onDelete={() => setRows((l) => l.filter((x) => x !== r))}>
          <span className="font-medium">{r}</span>
          <span className="block text-xs text-muted-foreground">Drag left, or press Delete</span>
        </SwipeDeleteRow>
      ))}
      {rows.length === 0 ? <Button onClick={() => setRows(["Invoice 214", "Invoice 215", "Invoice 216"])}>Reset</Button> : null}
    </div>
  );
}

function SearchDemo() {
  const [recents, setRecents] = React.useState(["linen shirt", "canvas tote", "running socks"]);
  return <MobileSearch className="mx-auto max-w-xs" alwaysShowRecents recents={recents} onClearRecents={() => setRecents([])} onRemoveRecent={(r) => setRecents((l) => l.filter((x) => x !== r))} />;
}

function SnackbarDemo() {
  const [items, setItems] = React.useState([
    { id: "1", message: "Photo saved" },
    { id: "2", message: "Message archived", actionLabel: "Undo" },
    { id: "3", message: "3 items added to cart" },
  ]);
  return (
    <div className={frame}>
      <div className="p-4"><Button onClick={() => setItems((l) => [...l, { id: String(Date.now()), message: "New message" }])}>Add snackbar</Button></div>
      <SnackbarStack position="absolute" items={items} onDismiss={(id) => setItems((l) => l.filter((i) => i.id !== id))} />
    </div>
  );
}

function ShareDemo() {
  const [open, setOpen] = React.useState(true);
  return (
    <div className={frame}>
      <div className="p-4"><Button onClick={() => setOpen(true)}>Share</Button></div>
      <ShareActionsSheet position="absolute" open={open} onOpenChange={setOpen} title="Share" link="https://goatui.dev/s/abc123" targets={[{ id: "m", label: "Messages", icon: "M" }, { id: "e", label: "Email", icon: "E" }, { id: "n", label: "Notes", icon: "N" }, { id: "a", label: "AirDrop", icon: "A" }]} />
    </div>
  );
}

export const MOBILE2_DEMOS: Record<string, () => React.ReactElement> = {
  "swipe-delete-row": () => <SwipeDeleteDemo />,
  "swipe-pager": () => <SwipePager className="mx-auto max-w-xs" tabs={[{ id: "a", label: "Posts", content: <p className="rounded-lg border border-border p-4">12 posts this week. Most read: Spring menu notes.</p> }, { id: "b", label: "Likes", content: <p className="rounded-lg border border-border p-4">48 likes. Top fan: Asha Rao.</p> }, { id: "c", label: "Saved", content: <p className="rounded-lg border border-border p-4">3 saved drafts.</p> }]} />,
  "center-action-nav": () => <CenterActionNav className="mx-auto max-w-sm rounded-lg border" items={[{ id: "h", label: "Home", icon: "H" }, { id: "s", label: "Search", icon: "S" }, { id: "i", label: "Inbox", icon: "I" }, { id: "m", label: "Me", icon: "M" }]} />,
  "story-viewer": () => <StoryViewer className="mx-auto h-80 max-w-xs" paused onClose={() => {}} stories={[{ id: "1", content: <div className="text-center"><p className="text-xs opacity-70">Today</p><h3 className="mt-2 text-2xl font-semibold">New menu is live</h3><p className="mt-2 text-sm opacity-80">Tap right for the next story.</p></div> }, { id: "2", content: <p className="text-xl font-semibold">Open until 11 PM</p> }]} />,
  "mobile-search": () => <SearchDemo />,
  "snackbar-stack": () => <SnackbarDemo />,
  "step-header": () => <StepHeader className="mx-auto max-w-sm rounded-lg border" steps={["Cart", "Address", "Payment", "Review"]} current={1} onBack={() => {}} />,
  "share-actions-sheet": () => <ShareDemo />,
  "date-wheel": () => <DateWheel className="mx-auto max-w-xs" defaultValue="2026-03-14" />,
  "cart-bottom-bar": () => <CartBottomBar position="sticky" itemCount={3} total="$48.00" defaultExpanded>{<ul className="grid gap-1"><li className="flex justify-between"><span>Linen shirt</span><span>$24.00</span></li><li className="flex justify-between"><span>Canvas tote</span><span>$14.00</span></li><li className="flex justify-between"><span>Socks</span><span>$10.00</span></li></ul>}</CartBottomBar>,
  "pull-down-menu": () => <div className="h-52"><PullDownMenu label="More" defaultOpen items={[{ id: "e", label: "Edit", icon: "E" }, { id: "a", label: "Archive", disabled: true }, { id: "d", label: "Delete", destructive: true }]} /></div>,
};
