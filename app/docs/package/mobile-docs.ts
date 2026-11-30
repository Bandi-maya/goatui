import type { ComponentDoc, PropRow } from "./components-data";

const cls: PropRow = { name: "className", type: "string", default: "-", description: "Merged last, so overrides win." };

export const MOBILE_DOCS: ComponentDoc[] = [
  {
    slug: "mobile-bottom-sheet",
    name: "MobileBottomSheet",
    description: "Modal bottom sheet with snap heights. The handle cycles snaps, arrow keys move it and dragging down closes.",
    usage: `import { MobileBottomSheet } from "@goatui/react";

<MobileBottomSheet open={open} onOpenChange={setOpen} title="Filters" snapPoints={[50, 90]}>...</MobileBottomSheet>`,
    propsTitle: "MobileBottomSheet",
    props: [
      { name: "open", type: "boolean", default: "-", description: "Controlled open state." },
      { name: "onOpenChange", type: "(open: boolean) => void", default: "-", description: "Called on Escape, backdrop, drag or close." },
      { name: "title", type: "string", default: "-", description: "Dialog label." },
      { name: "snapPoints", type: "number[]", default: "[50, 90]", description: "Heights in percent of the frame." },
      { name: "defaultSnap", type: "number", default: "0", description: "Index of the starting snap." },
      { name: "position", type: "\"fixed\" | \"absolute\"", default: "\"fixed\"", description: "Use absolute inside a relative frame." },
      { name: "handleLabel", type: "string", default: "\"Resize sheet\"", description: "Accessible name of the handle." },
      { name: "closeOnBackdrop", type: "boolean", default: "true", description: "Close when the backdrop is clicked." },
      cls,
    ],
  },
  {
    slug: "mobile-action-sheet",
    name: "MobileActionSheet",
    description: "Stacked list of actions with a separate cancel button. Destructive actions are tinted.",
    usage: `import { MobileActionSheet } from "@goatui/react";

<MobileActionSheet open={open} onOpenChange={setOpen} title="Photo" actions={[{ id: "share", label: "Share" }, { id: "del", label: "Delete", destructive: true }]} />`,
    propsTitle: "MobileActionSheet",
    props: [
      { name: "open", type: "boolean", default: "-", description: "Controlled open state." },
      { name: "onOpenChange", type: "(open: boolean) => void", default: "-", description: "Called when it should close." },
      { name: "title", type: "string", default: "-", description: "Optional heading." },
      { name: "message", type: "string", default: "-", description: "Optional supporting text." },
      { name: "actions", type: "ActionSheetAction[]", default: "-", description: "Items with id, label, destructive, disabled and onSelect." },
      { name: "cancelLabel", type: "string", default: "\"Cancel\"", description: "Cancel button text." },
      { name: "position", type: "\"fixed\" | \"absolute\"", default: "\"fixed\"", description: "Use absolute inside a relative frame." },
      cls,
    ],
  },
  {
    slug: "pull-to-refresh",
    name: "PullToRefresh",
    description: "Pull a list down to refresh it. Shows the pull progress, a spinner while loading, and a hidden button for keyboard users.",
    usage: `import { PullToRefresh } from "@goatui/react";

<PullToRefresh onRefresh={async () => { await reload(); }}>...</PullToRefresh>`,
    propsTitle: "PullToRefresh",
    props: [
      { name: "onRefresh", type: "() => Promise<void> | void", default: "-", description: "Called when released past the threshold." },
      { name: "threshold", type: "number", default: "70", description: "Pull distance in px." },
      { name: "refreshLabel", type: "string", default: "\"Refresh\"", description: "Keyboard button label." },
      { name: "refreshingLabel", type: "string", default: "\"Refreshing\"", description: "Status text while loading." },
      cls,
    ],
  },
  {
    slug: "swipe-card-stack",
    name: "SwipeCardStack",
    description: "Stack of cards. Drag the top one left or right, use the buttons, or press the arrow keys.",
    usage: `import { SwipeCardStack } from "@goatui/react";

<SwipeCardStack cards={[{ id: "a", content: "Card A" }]} onSwipe={(card, dir) => {}} />`,
    propsTitle: "SwipeCardStack",
    props: [
      { name: "cards", type: "SwipeCard[]", default: "-", description: "Cards with id and content." },
      { name: "onSwipe", type: "(card: SwipeCard, dir: SwipeDirection) => void", default: "-", description: "Called for each swipe." },
      { name: "onEmpty", type: "() => void", default: "-", description: "Called after the last card." },
      { name: "threshold", type: "number", default: "100", description: "Drag distance in px." },
      { name: "leftLabel", type: "string", default: "\"Skip\"", description: "Left button label." },
      { name: "rightLabel", type: "string", default: "\"Like\"", description: "Right button label." },
      { name: "emptyLabel", type: "string", default: "\"No more cards\"", description: "Shown when empty." },
      cls,
    ],
  },
  {
    slug: "app-tab-bar",
    name: "AppTabBar",
    description: "App-style bottom tab bar with icons, labels and count badges. The current tab uses aria-current.",
    usage: `import { AppTabBar } from "@goatui/react";

<AppTabBar items={[{ id: "home", label: "Home", icon: <HomeIcon /> }]} defaultValue="home" />`,
    propsTitle: "AppTabBar",
    props: [
      { name: "items", type: "AppTabItem[]", default: "-", description: "Tabs with id, label, icon and badge." },
      { name: "value / defaultValue", type: "string", default: "first item", description: "Controlled or initial tab." },
      { name: "onValueChange", type: "(id: string) => void", default: "-", description: "Called on change." },
      cls,
    ],
  },
  {
    slug: "floating-action-bar",
    name: "FloatingActionBar",
    description: "Pill toolbar that appears for a selection, with a summary, actions and a dismiss button.",
    usage: `import { FloatingActionBar } from "@goatui/react";

<FloatingActionBar visible summary="3 selected" actions={[{ id: "del", label: "Delete", destructive: true }]} />`,
    propsTitle: "FloatingActionBar",
    props: [
      { name: "visible", type: "boolean", default: "-", description: "Show or hide the bar." },
      { name: "summary", type: "ReactNode", default: "-", description: "Status text, announced politely." },
      { name: "actions", type: "FloatingBarAction[]", default: "-", description: "Buttons with id, label, destructive and onSelect." },
      { name: "onDismiss", type: "() => void", default: "-", description: "Shows the dismiss button when set." },
      { name: "dismissLabel", type: "string", default: "\"Clear selection\"", description: "Dismiss button name." },
      { name: "position", type: "\"fixed\" | \"absolute\"", default: "\"fixed\"", description: "Use absolute inside a relative frame." },
      cls,
    ],
  },
  {
    slug: "onboarding-splash",
    name: "OnboardingSplash",
    description: "Full-height onboarding with slides, progress dots, a next button and skip.",
    usage: `import { OnboardingSplash } from "@goatui/react";

<OnboardingSplash slides={[{ id: "1", title: "Welcome" }]} onFinish={() => {}} />`,
    propsTitle: "OnboardingSplash",
    props: [
      { name: "slides", type: "OnboardingSlide[]", default: "-", description: "Slides with id, title, description and media." },
      { name: "index / defaultIndex", type: "number", default: "0", description: "Controlled or initial slide." },
      { name: "onIndexChange", type: "(i: number) => void", default: "-", description: "Called on change." },
      { name: "onFinish", type: "() => void", default: "-", description: "Called on the last slide or Skip." },
      { name: "nextLabel", type: "string", default: "\"Next\"", description: "Next button text." },
      { name: "finishLabel", type: "string", default: "\"Get started\"", description: "Last slide button text." },
      { name: "skipLabel", type: "string", default: "\"Skip\"", description: "Skip button text." },
      cls,
    ],
  },
  {
    slug: "permission-prompt-sheet",
    name: "PermissionPromptSheet",
    description: "Bottom sheet that explains why a permission is needed before the system asks.",
    usage: `import { PermissionPromptSheet } from "@goatui/react";

<PermissionPromptSheet open={open} onOpenChange={setOpen} permission="Notifications" reason="So you see replies." onAllow={ask} />`,
    propsTitle: "PermissionPromptSheet",
    props: [
      { name: "open", type: "boolean", default: "-", description: "Controlled open state." },
      { name: "onOpenChange", type: "(open: boolean) => void", default: "-", description: "Called when it closes." },
      { name: "permission", type: "string", default: "-", description: "Permission name used in the title." },
      { name: "reason", type: "ReactNode", default: "-", description: "Why it is needed." },
      { name: "icon", type: "ReactNode", default: "-", description: "Optional icon." },
      { name: "benefits", type: "string[]", default: "-", description: "Short bullet list." },
      { name: "allowLabel", type: "string", default: "\"Allow\"", description: "Primary button." },
      { name: "denyLabel", type: "string", default: "\"Not now\"", description: "Secondary button." },
      { name: "onAllow", type: "() => void", default: "-", description: "Allow callback (required)." },
      { name: "onDeny", type: "() => void", default: "-", description: "Deny callback." },
      cls,
    ],
  },
  {
    slug: "screen-skeleton",
    name: "ScreenSkeleton",
    description: "Whole-screen loading placeholder in list, card, profile and feed layouts. One polite status message, no motion when disabled.",
    usage: `import { ScreenSkeleton } from "@goatui/react";

<ScreenSkeleton variant="feed" count={3} />`,
    propsTitle: "ScreenSkeleton",
    props: [
      { name: "variant", type: "\"list\" | \"card\" | \"profile\" | \"feed\"", default: "\"list\"", description: "Layout." },
      { name: "count", type: "number", default: "4", description: "Number of rows or cards." },
      { name: "label", type: "string", default: "\"Loading\"", description: "Status text for screen readers." },
      { name: "animated", type: "boolean", default: "true", description: "Set false to stop the pulse." },
      cls,
    ],
  },
  {
    slug: "fab-speed-dial",
    name: "FabSpeedDial",
    description: "Floating button that fans out labelled actions. Escape closes it.",
    usage: `import { FabSpeedDial } from "@goatui/react";

<FabSpeedDial actions={[{ id: "note", label: "New note", icon: <NoteIcon /> }]} />`,
    propsTitle: "FabSpeedDial",
    props: [
      { name: "actions", type: "SpeedDialAction[]", default: "-", description: "Actions with id, label, icon and onSelect." },
      { name: "open / defaultOpen", type: "boolean", default: "false", description: "Controlled or initial state." },
      { name: "onOpenChange", type: "(open: boolean) => void", default: "-", description: "Called on toggle." },
      { name: "icon", type: "ReactNode", default: "+", description: "Main button icon." },
      { name: "label", type: "string", default: "\"Actions\"", description: "Main button name." },
      cls,
    ],
  },
  {
    slug: "large-title-header",
    name: "LargeTitleHeader",
    description: "Header whose big title shrinks into a compact bar after scrolling. Drive it with a prop or a scroll container ref.",
    usage: `import { LargeTitleHeader } from "@goatui/react";

<LargeTitleHeader title="Inbox" scrollRef={listRef} />`,
    propsTitle: "LargeTitleHeader",
    props: [
      { name: "title", type: "string", default: "-", description: "Title text." },
      { name: "collapsed", type: "boolean", default: "-", description: "Controlled collapsed state." },
      { name: "scrollRef", type: "RefObject<HTMLElement>", default: "-", description: "Container whose scrollTop drives it." },
      { name: "collapseAt", type: "number", default: "32", description: "Scroll distance in px." },
      { name: "onBack", type: "() => void", default: "-", description: "Shows a back button when set." },
      { name: "backLabel", type: "string", default: "\"Back\"", description: "Back button name." },
      { name: "trailing", type: "ReactNode", default: "-", description: "Right-side content." },
      cls,
    ],
  },
  {
    slug: "picker-sheet",
    name: "PickerSheet",
    description: "Bottom sheet with a single-choice list, built as a radio group.",
    usage: `import { PickerSheet } from "@goatui/react";

<PickerSheet open={open} onOpenChange={setOpen} title="Sort by" value={v} onValueChange={setV} options={[{ value: "new", label: "Newest" }]} />`,
    propsTitle: "PickerSheet",
    props: [
      { name: "options", type: "PickerOption[]", default: "-", description: "Options with value, label and description." },
      { name: "value", type: "string", default: "-", description: "Selected value." },
      { name: "onValueChange", type: "(value: string) => void", default: "-", description: "Called on pick." },
      { name: "open / onOpenChange / title", type: "-", default: "-", description: "Same as MobileBottomSheet." },
      cls,
    ],
  },
  {
    slug: "sticky-cta-bar",
    name: "StickyCtaBar",
    description: "Bottom bar with a price or summary and one main button.",
    usage: `import { StickyCtaBar } from "@goatui/react";

<StickyCtaBar label="Total" value="$48.00" ctaLabel="Pay now" />`,
    propsTitle: "StickyCtaBar",
    props: [
      { name: "label", type: "string", default: "-", description: "Small caption." },
      { name: "value", type: "ReactNode", default: "-", description: "Price or summary." },
      { name: "ctaLabel", type: "string", default: "-", description: "Button text." },
      { name: "onCtaClick", type: "() => void", default: "-", description: "Click handler." },
      { name: "disabled", type: "boolean", default: "false", description: "Disable the button." },
      { name: "position", type: "\"sticky\" | \"fixed\" | \"absolute\"", default: "\"sticky\"", description: "Positioning." },
      cls,
    ],
  },
];
