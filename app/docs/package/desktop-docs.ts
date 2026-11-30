import type { ComponentDoc, PropRow } from "./components-data";

const cls: PropRow = { name: "className", type: "string", default: "-", description: "Merged last, so overrides win." };

export const DESKTOP_DOCS: ComponentDoc[] = [
  {
    slug: "app-window-frame",
    name: "AppWindowFrame",
    description: "Desktop window chrome with close, minimize and maximize dots, a centred title and a content area. A dot is only active when its handler is set.",
    usage: `import { AppWindowFrame } from "@goatui/react";

<AppWindowFrame title="Notes" onClose={close}>...</AppWindowFrame>`,
    propsTitle: "AppWindowFrame",
    props: [
      { name: "title", type: "ReactNode", default: "-", description: "Centred title." },
      { name: "actions", type: "ReactNode", default: "-", description: "Content at the right end of the title bar." },
      { name: "onClose / onMinimize / onMaximize", type: "() => void", default: "-", description: "Enable the matching dot." },
      { name: "inactive", type: "boolean", default: "false", description: "Dim the title bar." },
      cls,
    ],
  },
  {
    slug: "collapsible-rail",
    name: "CollapsibleRail",
    description: "Sidebar that folds down to an icon rail. Collapsed items keep their name as the accessible label and a tooltip.",
    usage: `import { CollapsibleRail } from "@goatui/react";

<CollapsibleRail items={[{ id: "files", label: "Files", icon: <FilesIcon /> }]} />`,
    propsTitle: "CollapsibleRail",
    props: [
      { name: "items", type: "RailItem[]", default: "-", description: "Items with id, label, icon and badge." },
      { name: "value / defaultValue", type: "string", default: "first item", description: "Controlled or initial selection." },
      { name: "onValueChange", type: "(id: string) => void", default: "-", description: "Called on change." },
      { name: "collapsed / defaultCollapsed", type: "boolean", default: "false", description: "Controlled or initial state." },
      { name: "onCollapsedChange", type: "(v: boolean) => void", default: "-", description: "Called on toggle." },
      { name: "header", type: "ReactNode", default: "-", description: "Shown above the items when expanded." },
      { name: "toggleLabel", type: "string", default: "\"Toggle sidebar\"", description: "Toggle button name." },
      cls,
    ],
  },
  {
    slug: "inspector-panel",
    name: "InspectorPanel",
    description: "Right-hand panel for the selected item with titled sections of label and value rows.",
    usage: `import { InspectorPanel } from "@goatui/react";

<InspectorPanel title="report.pdf" sections={[{ id: "g", title: "General", rows: [{ label: "Size", value: "2 MB" }] }]} />`,
    propsTitle: "InspectorPanel",
    props: [
      { name: "title", type: "ReactNode", default: "-", description: "Panel title." },
      { name: "sections", type: "InspectorSection[]", default: "-", description: "Sections with id, title, rows and content." },
      { name: "onClose", type: "() => void", default: "-", description: "Shows a close button." },
      { name: "closeLabel", type: "string", default: "\"Close inspector\"", description: "Close button name." },
      { name: "empty", type: "ReactNode", default: "\"Nothing selected\"", description: "Shown when there are no sections." },
      cls,
    ],
  },
  {
    slug: "doc-tab-strip",
    name: "DocTabStrip",
    description: "Editor-style tab strip with close buttons. Reorder by drag and drop or Alt+Arrow. Middle-click closes.",
    usage: `import { DocTabStrip } from "@goatui/react";

<DocTabStrip tabs={tabs} onClose={close} onReorder={setOrder} />`,
    propsTitle: "DocTabStrip",
    props: [
      { name: "tabs", type: "DocTab[]", default: "-", description: "Tabs with id, label and dirty." },
      { name: "value / defaultValue", type: "string", default: "first item", description: "Controlled or initial selection." },
      { name: "onValueChange", type: "(id: string) => void", default: "-", description: "Called on change." },
      { name: "onClose", type: "(id: string) => void", default: "-", description: "Shows close buttons." },
      { name: "onReorder", type: "(ids: string[]) => void", default: "-", description: "Makes tabs reorderable." },
      { name: "closeLabel", type: "(tab: DocTab) => string", default: "Close {label}", description: "Close button name." },
      cls,
    ],
  },
  {
    slug: "app-status-bar",
    name: "AppStatusBar",
    description: "Thin status bar for an app window. Items on both sides, with buttons for clickable ones.",
    usage: `import { AppStatusBar } from "@goatui/react";

<AppStatusBar start={[{ id: "b", label: "main" }]} end={[{ id: "l", label: "Ln 12, Col 4" }]} />`,
    propsTitle: "AppStatusBar",
    props: [
      { name: "start", type: "StatusItem[]", default: "[]", description: "Left items: id, label, onClick, tone, title." },
      { name: "end", type: "StatusItem[]", default: "[]", description: "Right items." },
      cls,
    ],
  },
  {
    slug: "drag-split-view",
    name: "DragSplitView",
    description: "Two panes with a draggable divider. The divider is a separator that also moves with the arrow keys, Home and End.",
    usage: `import { DragSplitView } from "@goatui/react";

<DragSplitView start={<List />} end={<Detail />} defaultSize={35} />`,
    propsTitle: "DragSplitView",
    props: [
      { name: "start / end", type: "ReactNode", default: "-", description: "The two panes." },
      { name: "size / defaultSize", type: "number", default: "40", description: "Start pane size in percent." },
      { name: "onSizeChange", type: "(n: number) => void", default: "-", description: "Called while dragging." },
      { name: "min / max", type: "number", default: "15 / 85", description: "Limits in percent." },
      { name: "orientation", type: "\"horizontal\" | \"vertical\"", default: "\"horizontal\"", description: "Direction of the split." },
      { name: "handleLabel", type: "string", default: "\"Resize panes\"", description: "Divider name." },
      cls,
    ],
  },
  {
    slug: "grouped-toolbar",
    name: "GroupedToolbar",
    description: "Toolbar of button groups split by separators, with toggle buttons and arrow-key movement.",
    usage: `import { GroupedToolbar } from "@goatui/react";

<GroupedToolbar groups={[{ id: "f", buttons: [{ id: "b", label: "Bold", icon: "B", pressed: true }] }]} />`,
    propsTitle: "GroupedToolbar",
    props: [
      { name: "groups", type: "ToolbarGroup[]", default: "-", description: "Groups with id, label and buttons." },
      { name: "showLabels", type: "boolean", default: "false", description: "Show text next to icons." },
      cls,
    ],
  },
  {
    slug: "path-bar",
    name: "PathBar",
    description: "Breadcrumb path bar. The last segment is the current page. Long paths fold the middle into a button.",
    usage: `import { PathBar } from "@goatui/react";

<PathBar segments={[{ id: "home", label: "Home" }, { id: "docs", label: "Docs" }]} onNavigate={go} />`,
    propsTitle: "PathBar",
    props: [
      { name: "segments", type: "PathSegment[]", default: "-", description: "Segments with id and label." },
      { name: "onNavigate", type: "(s: PathSegment, i: number) => void", default: "-", description: "Called for earlier segments." },
      { name: "maxVisible", type: "number", default: "4", description: "Segments shown before folding." },
      { name: "separator", type: "ReactNode", default: "\"/\"", description: "Between segments." },
      { name: "label", type: "string", default: "\"Path\"", description: "Nav landmark name." },
      cls,
    ],
  },
  {
    slug: "context-info-panel",
    name: "ContextInfoPanel",
    description: "Side panel about the current item with a header and collapsible sections. Several sections can be open.",
    usage: `import { ContextInfoPanel } from "@goatui/react";

<ContextInfoPanel title="Order 1042" sections={[{ id: "c", title: "Customer", content: "Asha Rao" }]} />`,
    propsTitle: "ContextInfoPanel",
    props: [
      { name: "title / subtitle", type: "ReactNode", default: "-", description: "Header text." },
      { name: "sections", type: "ContextSection[]", default: "-", description: "Sections with id, title, content and meta." },
      { name: "defaultOpen / open", type: "string[]", default: "first section", description: "Open section ids." },
      { name: "onOpenChange", type: "(ids: string[]) => void", default: "-", description: "Called on toggle." },
      { name: "actions", type: "ReactNode", default: "-", description: "Right side of the header." },
      cls,
    ],
  },
  {
    slug: "app-command-bar",
    name: "AppCommandBar",
    description: "Inline command bar: a combobox that filters commands while you type. Up and Down move, Enter runs.",
    usage: `import { AppCommandBar } from "@goatui/react";

<AppCommandBar items={[{ id: "open", label: "Open file", shortcut: "Ctrl O", onSelect: open }]} />`,
    propsTitle: "AppCommandBar",
    props: [
      { name: "items", type: "CommandBarItem[]", default: "-", description: "Items with id, label, hint, shortcut, keywords, disabled and onSelect." },
      { name: "placeholder", type: "string", default: "\"Type a command\"", description: "Input label." },
      { name: "emptyLabel", type: "string", default: "\"No matching commands\"", description: "Shown with no matches." },
      { name: "onRun", type: "(item: CommandBarItem) => void", default: "-", description: "Called after a command runs." },
      { name: "autoFocus", type: "boolean", default: "false", description: "Focus the input on mount." },
      cls,
    ],
  },
  {
    slug: "notification-tray",
    name: "NotificationTray",
    description: "Bell button with an unread count that opens a tray of notifications.",
    usage: `import { NotificationTray } from "@goatui/react";

<NotificationTray notifications={list} onRead={markRead} onDismiss={remove} />`,
    propsTitle: "NotificationTray",
    props: [
      { name: "notifications", type: "TrayNotification[]", default: "-", description: "Items with id, title, body, time and read." },
      { name: "onRead / onDismiss", type: "(id: string) => void", default: "-", description: "Item callbacks." },
      { name: "onMarkAllRead / onClearAll", type: "() => void", default: "-", description: "Header actions." },
      { name: "open / defaultOpen", type: "boolean", default: "false", description: "Controlled or initial state." },
      { name: "onOpenChange", type: "(open: boolean) => void", default: "-", description: "Called on toggle." },
      { name: "label", type: "string", default: "\"Notifications\"", description: "Bell and tray name." },
      { name: "align", type: "\"start\" | \"end\"", default: "\"end\"", description: "Tray edge." },
      cls,
    ],
  },
  {
    slug: "prefs-sidebar",
    name: "PrefsSidebar",
    description: "Preferences layout: a list of panes on the left, the chosen pane on the right. Vertical tablist with arrow keys.",
    usage: `import { PrefsSidebar } from "@goatui/react";

<PrefsSidebar panes={[{ id: "general", label: "General", content: <General /> }]} />`,
    propsTitle: "PrefsSidebar",
    props: [
      { name: "panes", type: "PrefsPane[]", default: "-", description: "Panes with id, label, icon and content." },
      { name: "value / defaultValue", type: "string", default: "first pane", description: "Controlled or initial pane." },
      { name: "onValueChange", type: "(id: string) => void", default: "-", description: "Called on change." },
      { name: "title", type: "string", default: "\"Settings\"", description: "List heading." },
      cls,
    ],
  },
];
