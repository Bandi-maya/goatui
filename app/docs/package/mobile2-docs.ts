import type { ComponentDoc, PropRow } from "./components-data";

const cls: PropRow = { name: "className", type: "string", default: "-", description: "Merged last, so overrides win." };

export const MOBILE2_DOCS: ComponentDoc[] = [
  {
    slug: "swipe-delete-row",
    name: "SwipeDeleteRow",
    description: "List row that reveals Delete when dragged left and deletes on a long swipe. The button and the Delete key work without a pointer.",
    usage: `import { SwipeDeleteRow } from "@goatui/react";

<SwipeDeleteRow onDelete={() => remove(id)}>Invoice 214</SwipeDeleteRow>`,
    propsTitle: "SwipeDeleteRow",
    props: [
      { name: "onDelete", type: "() => void", default: "-", description: "Called when the row is deleted." },
      { name: "deleteLabel", type: "string", default: "\"Delete\"", description: "Button text." },
      { name: "threshold", type: "number", default: "96", description: "Drag distance in px that deletes." },
      cls,
    ],
  },
  {
    slug: "swipe-pager",
    name: "SwipePager",
    description: "Segmented tab header over swipeable pages. Click a tab, press the arrow keys or drag the page.",
    usage: `import { SwipePager } from "@goatui/react";

<SwipePager tabs={[{ id: "a", label: "Posts", content: <Posts /> }, { id: "b", label: "Likes", content: <Likes /> }]} />`,
    propsTitle: "SwipePager",
    props: [
      { name: "tabs", type: "SwipePagerTab[]", default: "-", description: "Tabs with id, label and content." },
      { name: "value / defaultValue", type: "string", default: "first tab", description: "Controlled or initial tab." },
      { name: "onValueChange", type: "(id: string) => void", default: "-", description: "Called on change." },
      cls,
    ],
  },
  {
    slug: "center-action-nav",
    name: "CenterActionNav",
    description: "Bottom navigation with a raised round action button in the middle.",
    usage: `import { CenterActionNav } from "@goatui/react";

<CenterActionNav items={items} onAction={create} />`,
    propsTitle: "CenterActionNav",
    props: [
      { name: "items", type: "CenterNavItem[]", default: "-", description: "Items with id, label and icon. Split evenly around the button." },
      { name: "value / defaultValue", type: "string", default: "first item", description: "Controlled or initial item." },
      { name: "onValueChange", type: "(id: string) => void", default: "-", description: "Called on change." },
      { name: "actionIcon", type: "ReactNode", default: "\"+\"", description: "Centre button icon." },
      { name: "actionLabel", type: "string", default: "\"Create\"", description: "Centre button name." },
      { name: "onAction", type: "() => void", default: "-", description: "Centre button click." },
      cls,
    ],
  },
  {
    slug: "story-viewer",
    name: "StoryViewer",
    description: "Story player with segmented progress bars, tap zones and auto-advance. The timer is off when the user prefers reduced motion.",
    usage: `import { StoryViewer } from "@goatui/react";

<StoryViewer stories={[{ id: "1", content: <Slide /> }]} onComplete={close} />`,
    propsTitle: "StoryViewer",
    props: [
      { name: "stories", type: "Story[]", default: "-", description: "Stories with id, content and duration." },
      { name: "index / defaultIndex", type: "number", default: "0", description: "Controlled or initial story." },
      { name: "onIndexChange", type: "(i: number) => void", default: "-", description: "Called on change." },
      { name: "onComplete", type: "() => void", default: "-", description: "Called after the last story." },
      { name: "onClose", type: "() => void", default: "-", description: "Shows a close button when set." },
      { name: "duration", type: "number", default: "5", description: "Seconds per story." },
      { name: "paused", type: "boolean", default: "false", description: "Stops the timer." },
      { name: "closeLabel / previousLabel / nextLabel", type: "string", default: "-", description: "Accessible names of the buttons." },
      cls,
    ],
  },
  {
    slug: "mobile-search",
    name: "MobileSearch",
    description: "Search field that lists recent searches while it is empty and focused.",
    usage: `import { MobileSearch } from "@goatui/react";

<MobileSearch recents={["shoes", "bags"]} onSubmit={search} />`,
    propsTitle: "MobileSearch",
    props: [
      { name: "value / defaultValue", type: "string", default: "\"\"", description: "Controlled or initial text." },
      { name: "onValueChange", type: "(v: string) => void", default: "-", description: "Called on typing." },
      { name: "onSubmit", type: "(v: string) => void", default: "-", description: "Enter, or a recent search is chosen." },
      { name: "recents", type: "string[]", default: "[]", description: "Recent searches." },
      { name: "onClearRecents", type: "() => void", default: "-", description: "Shows Clear all." },
      { name: "onRemoveRecent", type: "(v: string) => void", default: "-", description: "Shows a remove button per item." },
      { name: "placeholder", type: "string", default: "\"Search\"", description: "Field label." },
      { name: "alwaysShowRecents", type: "boolean", default: "false", description: "Show recents without focus." },
      cls,
    ],
  },
  {
    slug: "snackbar-stack",
    name: "SnackbarStack",
    description: "Controlled stack of short bottom messages with optional action. The parent owns the list and any timers.",
    usage: `import { SnackbarStack } from "@goatui/react";

<SnackbarStack items={items} onDismiss={(id) => setItems((l) => l.filter((i) => i.id !== id))} />`,
    propsTitle: "SnackbarStack",
    props: [
      { name: "items", type: "SnackbarItem[]", default: "-", description: "Items with id, message, actionLabel and onAction." },
      { name: "onDismiss", type: "(id: string) => void", default: "-", description: "Called on dismiss or action." },
      { name: "max", type: "number", default: "3", description: "Newest items shown." },
      { name: "dismissLabel", type: "string", default: "\"Dismiss\"", description: "Close button name." },
      { name: "position", type: "\"fixed\" | \"absolute\"", default: "\"fixed\"", description: "Use absolute inside a frame." },
      cls,
    ],
  },
  {
    slug: "step-header",
    name: "StepHeader",
    description: "Header for multi-step flows with a back button, the step name, Step n of N and a progress bar.",
    usage: `import { StepHeader } from "@goatui/react";

<StepHeader steps={["Cart", "Address", "Pay"]} current={1} onBack={back} />`,
    propsTitle: "StepHeader",
    props: [
      { name: "steps", type: "string[]", default: "-", description: "Step names." },
      { name: "current", type: "number", default: "-", description: "Zero-based current step." },
      { name: "onBack", type: "() => void", default: "-", description: "Shows the back button." },
      { name: "backLabel", type: "string", default: "\"Back\"", description: "Back button name." },
      { name: "progressText", type: "(c: number, t: number) => string", default: "Step c of t", description: "Builds the progress text." },
      cls,
    ],
  },
  {
    slug: "share-actions-sheet",
    name: "ShareActionsSheet",
    description: "Bottom sheet with a grid of share targets and an optional copy-link row.",
    usage: `import { ShareActionsSheet } from "@goatui/react";

<ShareActionsSheet open={open} onOpenChange={setOpen} title="Share" link={url} targets={targets} />`,
    propsTitle: "ShareActionsSheet",
    props: [
      { name: "targets", type: "ShareTarget[]", default: "-", description: "Targets with id, label, icon and onSelect." },
      { name: "link", type: "string", default: "-", description: "Shows a copy-link row." },
      { name: "copyLabel / copiedLabel", type: "string", default: "\"Copy link\" / \"Copied\"", description: "Button text." },
      { name: "onLinkCopy", type: "(link: string) => void", default: "-", description: "Called on copy." },
      { name: "open / onOpenChange / title", type: "-", default: "-", description: "Same as MobileBottomSheet." },
      cls,
    ],
  },
  {
    slug: "date-wheel",
    name: "DateWheel",
    description: "Three-column wheel for day, month and year. Click a neighbour, use the arrow keys or the mouse wheel. The day clamps to the month length.",
    usage: `import { DateWheel } from "@goatui/react";

<DateWheel defaultValue="2026-03-14" onValueChange={setDate} />`,
    propsTitle: "DateWheel",
    props: [
      { name: "value / defaultValue", type: "string", default: "today", description: "Controlled or initial date as YYYY-MM-DD." },
      { name: "onValueChange", type: "(iso: string) => void", default: "-", description: "Called on change." },
      { name: "minYear", type: "number", default: "1990", description: "First year." },
      { name: "maxYear", type: "number", default: "2040", description: "Last year." },
      { name: "monthNames", type: "string[]", default: "Jan to Dec", description: "Month labels." },
      cls,
    ],
  },
  {
    slug: "cart-bottom-bar",
    name: "CartBottomBar",
    description: "Cart summary bar with item count and total. Tap the summary to expand line items. Hidden when the cart is empty.",
    usage: `import { CartBottomBar } from "@goatui/react";

<CartBottomBar itemCount={3} total="$48.00" onCtaClick={checkout}>{lines}</CartBottomBar>`,
    propsTitle: "CartBottomBar",
    props: [
      { name: "itemCount", type: "number", default: "-", description: "Number of items. 0 hides the bar." },
      { name: "total", type: "ReactNode", default: "-", description: "Total price." },
      { name: "ctaLabel", type: "string", default: "\"Checkout\"", description: "Button text." },
      { name: "onCtaClick", type: "() => void", default: "-", description: "Button click." },
      { name: "children", type: "ReactNode", default: "-", description: "Line items shown when expanded." },
      { name: "expanded / defaultExpanded", type: "boolean", default: "false", description: "Controlled or initial state." },
      { name: "onExpandedChange", type: "(v: boolean) => void", default: "-", description: "Called on toggle." },
      { name: "countText", type: "(n: number) => string", default: "n items", description: "Builds the count text." },
      { name: "position", type: "\"sticky\" | \"fixed\" | \"absolute\"", default: "\"sticky\"", description: "Positioning." },
      cls,
    ],
  },
  {
    slug: "pull-down-menu",
    name: "PullDownMenu",
    description: "Compact menu opened from a button. Arrow keys move, Escape and outside clicks close, and focus returns to the button.",
    usage: `import { PullDownMenu } from "@goatui/react";

<PullDownMenu label="More" items={[{ id: "edit", label: "Edit" }, { id: "del", label: "Delete", destructive: true }]} />`,
    propsTitle: "PullDownMenu",
    props: [
      { name: "label", type: "ReactNode", default: "-", description: "Trigger content." },
      { name: "items", type: "PullDownItem[]", default: "-", description: "Items with id, label, icon, destructive, disabled and onSelect." },
      { name: "open / defaultOpen", type: "boolean", default: "false", description: "Controlled or initial state." },
      { name: "onOpenChange", type: "(open: boolean) => void", default: "-", description: "Called on toggle." },
      { name: "align", type: "\"start\" | \"end\"", default: "\"start\"", description: "Menu edge." },
      cls,
    ],
  },
];
