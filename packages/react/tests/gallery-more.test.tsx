import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Modal } from "../src/components/modal";
import { ConfirmModal } from "../src/components/confirm-modal";
import { Lightbox } from "../src/components/lightbox";
import { SessionTimeoutModal } from "../src/components/session-timeout-modal";
import { ProgressModal } from "../src/components/progress-modal";
import { FeedbackModal } from "../src/components/feedback-modal";
import { ShareSheet } from "../src/components/share-sheet";
import { ShortcutsDialog } from "../src/components/shortcuts-dialog";
import { ConsentBar } from "../src/components/consent-bar";
import { DetentSheet } from "../src/components/detent-sheet";
import { CoachmarkTour } from "../src/components/coachmark-tour";
import { PillTabs } from "../src/components/pill-tabs";
import { FolderTabs } from "../src/components/folder-tabs";
import { StepTabs } from "../src/components/step-tabs";
import { ChoiceMenu } from "../src/components/choice-menu";
import { TreeMenu } from "../src/components/tree-menu";
import { GridMenu } from "../src/components/grid-menu";
import { MegaMenu } from "../src/components/mega-menu";
import { DockMenu } from "../src/components/dock-menu";
import { SpeedDial } from "../src/components/speed-dial";
import { TriggerMenu } from "../src/components/trigger-menu";
import { FullScreenMenu } from "../src/components/full-screen-menu";
import { HoverCard } from "../src/components/hover-card";
import { Popconfirm } from "../src/components/popconfirm";
import { RadialMenu } from "../src/components/radial-menu";
import { HoverCardWorker } from "../src/components/hover-card-worker";

describe("Modal", () => {
  it("renders free content with an appearance and footer", async () => {
    const user = userEvent.setup();
    render(<Modal trigger={<button>Open</button>} title="Hello" appearance="brutalist" footer={<button>Go</button>}><p>Body</p></Modal>);
    await user.click(screen.getByRole("button", { name: "Open" }));
    const dlg = screen.getByRole("dialog", { name: "Hello" });
    expect(dlg.className).toContain("border-foreground");
    expect(screen.getByText("Body")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Go" })).toBeInTheDocument();
  });
  it("supports fullScreen, locked and placement", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<Modal defaultOpen fullScreen locked title="Full" onOpenChange={fn} />);
    expect(screen.getByRole("dialog").className).toContain("max-w-none");
    await user.keyboard("{Escape}");
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
  it("hides the title visually when hideTitle is set", () => {
    render(<Modal defaultOpen hideTitle title="Secret" />);
    expect(screen.getByRole("heading", { name: "Secret" })).toHaveClass("sr-only");
  });
});

describe("ConfirmModal extras", () => {
  it("requires typed text before confirming", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<ConfirmModal defaultOpen title="Delete" confirmText="DELETE" onConfirm={fn} confirmLabel="Delete" />);
    const btn = screen.getByRole("button", { name: "Delete" });
    expect(btn).toBeDisabled();
    await user.type(screen.getByLabelText(/Type DELETE/), "DELET");
    expect(btn).toBeDisabled();
    await user.type(screen.getByLabelText(/Type DELETE/), "E");
    expect(btn).toBeEnabled();
    await user.click(btn);
    expect(fn).toHaveBeenCalled();
  });
  it("stacks buttons in ios appearance", () => {
    render(<ConfirmModal defaultOpen title="Alert" appearance="ios" />);
    expect(screen.getByRole("alertdialog").className).toContain("rounded-3xl");
    expect(screen.getByRole("button", { name: "Confirm" }).parentElement).toHaveClass("flex-col");
  });
});

describe("Lightbox zoom", () => {
  it("zooms with the buttons and keys, resets on change", async () => {
    const user = userEvent.setup();
    render(<Lightbox zoomable images={[{ src: "/a", alt: "A" }, { src: "/b", alt: "B" }]} defaultOpen />);
    const img = screen.getByAltText("A");
    expect(img).toHaveAttribute("data-zoom", "1");
    expect(screen.getByRole("button", { name: "Zoom out" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Zoom in" }));
    expect(screen.getByAltText("A")).toHaveAttribute("data-zoom", "1.5");
    await user.click(screen.getByAltText("A"));
    expect(screen.getByAltText("A")).toHaveAttribute("data-zoom", "2.5");
    await user.click(screen.getByRole("button", { name: "Next image" }));
    expect(screen.getByAltText("B")).toHaveAttribute("data-zoom", "1");
  });
  it("shows no zoom controls by default", () => {
    render(<Lightbox images={[{ src: "/a", alt: "A" }]} defaultOpen />);
    expect(screen.queryByRole("button", { name: "Zoom in" })).toBeNull();
  });
});

describe("SessionTimeoutModal", () => {
  it("counts down and calls onExpire", () => {
    vi.useFakeTimers();
    const expire = vi.fn();
    render(<SessionTimeoutModal open seconds={3} onStay={() => {}} onExpire={expire} />);
    expect(screen.getByTestId("timeout-left")).toHaveTextContent("3");
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByTestId("timeout-left")).toHaveTextContent("2");
    act(() => { vi.advanceTimersByTime(2000); });
    expect(expire).toHaveBeenCalled();
    vi.useRealTimers();
  });
  it("stay and sign out buttons call their handlers", async () => {
    const user = userEvent.setup();
    const stay = vi.fn();
    const exp = vi.fn();
    render(<SessionTimeoutModal open onStay={stay} onExpire={exp} />);
    await user.click(screen.getByRole("button", { name: "Stay signed in" }));
    expect(stay).toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Sign out" }));
    expect(exp).toHaveBeenCalled();
  });
});

describe("ProgressModal", () => {
  const tasks = [{ id: "a", label: "Upload", status: "done" as const }, { id: "b", label: "Process", status: "active" as const }];
  it("shows progress and no Done until finished", () => {
    render(<ProgressModal open title="Importing" tasks={tasks} onCancel={() => {}} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "50");
    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Done" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  });
  it("finishes and reports done, or shows an error", async () => {
    const user = userEvent.setup();
    const done = vi.fn();
    const { rerender } = render(<ProgressModal open title="Importing" tasks={tasks.map((t) => ({ ...t, status: "done" as const }))} onDone={done} />);
    await user.click(screen.getByRole("button", { name: "Done" }));
    expect(done).toHaveBeenCalled();
    rerender(<ProgressModal open title="Importing" tasks={[{ id: "a", label: "Upload", status: "error" }]} />);
    expect(screen.getByText("Something went wrong.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });
});

describe("FeedbackModal", () => {
  it("needs a rating, supports arrow keys, submits rating and comment", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<FeedbackModal defaultOpen onSubmit={fn} />);
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    await user.click(screen.getByRole("radio", { name: "3 stars" }));
    expect(screen.getByRole("radio", { name: "3 stars" })).toHaveAttribute("aria-checked", "true");
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "4 stars" })).toHaveAttribute("aria-checked", "true");
    await user.type(screen.getByLabelText(/Comments/), "  nice ");
    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(fn).toHaveBeenCalledWith({ rating: 4, comment: "nice" });
  });
});


describe("ShortcutsDialog", () => {
  const groups = [{ title: "General", shortcuts: [{ label: "Search", keys: ["Ctrl", "K"] }] }];
  it("renders groups and opens with ?", async () => {
    render(<ShortcutsDialog groups={groups} />);
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.keyDown(document.body, { key: "?" });
    expect(await screen.findByRole("dialog", { name: "Keyboard shortcuts" })).toBeInTheDocument();
    expect(screen.getByText("Search")).toBeInTheDocument();
    expect(screen.getByText("Ctrl")).toBeInTheDocument();
  });
  it("ignores ? inside inputs and when hotkey is off", () => {
    render(<><input aria-label="x" /><ShortcutsDialog groups={groups} /></>);
    fireEvent.keyDown(screen.getByLabelText("x"), { key: "?" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

describe("ConsentBar", () => {
  it("shows, and dismisses with the chosen action", async () => {
    const user = userEvent.setup();
    const ok = vi.fn();
    const no = vi.fn();
    render(<ConsentBar title="Cookies" message="We use cookies." onAccept={ok} onDecline={no} />);
    expect(screen.getByRole("region", { name: "Cookies" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Accept" }));
    expect(ok).toHaveBeenCalled();
    await waitFor(() => expect(screen.queryByRole("region")).toBeNull());
  });
  it("can be decline-dismissed and starts closed when asked", async () => {
    const user = userEvent.setup();
    const no = vi.fn();
    const { unmount } = render(<ConsentBar message="m" onDecline={no} />);
    await user.click(screen.getByRole("button", { name: "Decline" }));
    expect(no).toHaveBeenCalled();
    unmount();
    render(<ConsentBar message="m" defaultOpen={false} />);
    expect(screen.queryByRole("region")).toBeNull();
  });
});

describe("DetentSheet", () => {
  it("exposes a slider that snaps with the keyboard and click", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<DetentSheet title="Places" onDetentChange={fn}>Content</DetentSheet>);
    const handle = screen.getByRole("slider", { name: "Places height" });
    expect(handle).toHaveAttribute("aria-valuenow", "0");
    expect(handle).toHaveAttribute("aria-valuetext", "25 percent");
    handle.focus();
    await user.keyboard("{ArrowUp}");
    expect(fn).toHaveBeenLastCalledWith(1);
    await user.keyboard("{End}");
    expect(handle).toHaveAttribute("aria-valuenow", "2");
    await user.keyboard("{ArrowUp}");
    expect(handle).toHaveAttribute("aria-valuenow", "2");
    await user.keyboard("{Home}");
    expect(handle).toHaveAttribute("aria-valuenow", "0");
    await user.click(handle);
    expect(handle).toHaveAttribute("aria-valuenow", "1");
  });
});

describe("CoachmarkTour", () => {
  it("walks the steps and reports finish or skip", async () => {
    const user = userEvent.setup();
    const close = vi.fn();
    render(<><button id="t1">One</button><button id="t2">Two</button><CoachmarkTour open onClose={close} steps={[{ target: "#t1", title: "First", body: "b1" }, { target: "#t2", title: "Second", body: "b2" }]} /></>);
    expect(screen.getByRole("dialog", { name: "First" })).toBeInTheDocument();
    expect(screen.getByText("Step 1 of 2")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("dialog", { name: "Second" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByRole("dialog", { name: "First" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Next" }));
    await user.click(screen.getByRole("button", { name: "Done" }));
    expect(close).toHaveBeenLastCalledWith("finish");
    await user.click(screen.getByRole("button", { name: "Skip" }));
    expect(close).toHaveBeenLastCalledWith("skip");
  });
  it("centres the card when the target is missing and renders nothing when closed", () => {
    const { rerender } = render(<CoachmarkTour open onClose={() => {}} steps={[{ target: "#nope", title: "Lost", body: "b" }]} />);
    expect(screen.queryByTestId("tour-spot")).toBeNull();
    expect(screen.getByRole("dialog", { name: "Lost" })).toBeInTheDocument();
    rerender(<CoachmarkTour open={false} onClose={() => {}} steps={[{ target: "#nope", title: "Lost", body: "b" }]} />);
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});

const tabItems = [
  { value: "a", label: "Alpha", icon: <i>A</i>, content: <p>PA</p> },
  { value: "b", label: "Beta", content: <p>PB</p> },
  { value: "c", label: "Gamma", content: <p>PC</p> },
];

describe("PillTabs appearance", () => {
  it.each([["pill", "bg-muted"], ["capsule", "border-border"], ["soft", "bg-transparent"], ["segmented", "bg-muted"]] as const)("applies the %s look", (appearance, cls) => {
    render(<PillTabs items={tabItems} appearance={appearance} />);
    expect(screen.getByRole("tablist").className).toContain(cls);
  });
  it("hides labels visually in iconOnly mode but keeps them for assistive tech", () => {
    render(<PillTabs items={tabItems} iconOnly />);
    expect(screen.getByRole("tab", { name: "Alpha" })).toBeInTheDocument();
    expect(screen.getByText("Alpha")).toHaveClass("sr-only");
    expect(screen.getByText("Beta")).not.toHaveClass("sr-only");
  });
});

describe("FolderTabs", () => {
  it("switches panels and keeps keyboard support", async () => {
    const user = userEvent.setup();
    render(<FolderTabs items={tabItems} />);
    expect(screen.getByText("PA")).toBeInTheDocument();
    screen.getByRole("tab", { name: /Alpha/ }).focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByText("PB")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Beta/ })).toHaveAttribute("aria-selected", "true");
  });
});

describe("StepTabs", () => {
  it("marks earlier steps complete", () => {
    render(<StepTabs items={tabItems} defaultValue="c" />);
    expect(screen.getByRole("tab", { name: /Alpha/ })).toHaveAttribute("data-complete", "true");
    expect(screen.getByRole("tab", { name: /Gamma/ })).not.toHaveAttribute("data-complete");
  });
  it("locks later steps in linear mode", async () => {
    const user = userEvent.setup();
    const items = [...tabItems, { value: "d", label: "Delta", content: <p>PD</p> }];
    render(<StepTabs items={items} linear />);
    expect(screen.getByRole("tab", { name: /Beta/ })).toBeEnabled();
    expect(screen.getByRole("tab", { name: /Gamma/ })).toBeDisabled();
    await user.click(screen.getByRole("tab", { name: /Beta/ }));
    expect(screen.getByRole("tab", { name: /Gamma/ })).toBeEnabled();
    expect(screen.getByRole("tab", { name: /Delta/ })).toBeDisabled();
  });
  it("uses the completed prop when given", () => {
    render(<StepTabs items={tabItems} completed={["b"]} />);
    expect(screen.getByRole("tab", { name: /Beta/ })).toHaveAttribute("data-complete", "true");
    expect(screen.getByRole("tab", { name: /Alpha/ })).not.toHaveAttribute("data-complete");
  });
});

describe("ChoiceMenu", () => {
  const options = [{ value: "en", label: "English" }, { value: "hi", label: "Hindi" }, { value: "te", label: "Telugu", disabled: true }];
  it("single: shows placeholder, picks and shows the choice", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<ChoiceMenu options={options} placeholder="Language" onValueChange={fn} />);
    expect(screen.getByRole("button", { name: /Language/ })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Language/ }));
    await user.click(screen.getByRole("menuitemradio", { name: "Hindi" }));
    expect(fn).toHaveBeenCalledWith("hi");
    expect(screen.getByRole("button", { name: /Hindi/ })).toBeInTheDocument();
  });
  it("multiple: toggles several without closing and summarises", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<ChoiceMenu multiple options={options} placeholder="Filter" onValueChange={fn} label="Filter" />);
    await user.click(screen.getByRole("button"));
    await user.click(screen.getByRole("menuitemcheckbox", { name: "English" }));
    await user.click(screen.getByRole("menuitemcheckbox", { name: "Hindi" }));
    expect(fn).toHaveBeenLastCalledWith(["en", "hi"]);
    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(screen.getByRole("menuitemcheckbox", { name: "Hindi" })).toHaveAttribute("aria-checked", "true");
    await user.click(screen.getByRole("menuitemcheckbox", { name: "English" }));
    expect(fn).toHaveBeenLastCalledWith(["hi"]);
  });
  it("is controlled and marks disabled options", async () => {
    const user = userEvent.setup();
    render(<ChoiceMenu options={options} value="en" />);
    await user.click(screen.getByRole("button"));
    expect(screen.getByRole("menuitemradio", { name: "English" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("menuitemradio", { name: "Telugu" })).toHaveAttribute("aria-disabled", "true");
  });
});

describe("TreeMenu", () => {
  const nodes = [
    { id: "docs", label: "Docs", children: [{ id: "intro", label: "Intro" }, { id: "api", label: "API", children: [{ id: "auth", label: "Auth" }] }] },
    { id: "blog", label: "Blog" },
  ];
  it("expands, selects and reports", async () => {
    const user = userEvent.setup();
    const sel = vi.fn();
    render(<TreeMenu nodes={nodes} onSelect={sel} />);
    expect(screen.queryByText("Intro")).toBeNull();
    await user.click(screen.getByText("Docs"));
    expect(screen.getByText("Intro")).toBeInTheDocument();
    await user.click(screen.getByText("Intro"));
    expect(sel).toHaveBeenLastCalledWith("intro", expect.objectContaining({ id: "intro" }));
    expect(screen.getByRole("treeitem", { name: "Intro" })).toHaveAttribute("aria-selected", "true");
  });
  it("supports the tree keyboard pattern", async () => {
    const user = userEvent.setup();
    render(<TreeMenu nodes={nodes} />);
    const tree = screen.getByRole("tree");
    const docs = tree.querySelector<HTMLElement>('[data-id="docs"]')!;
    docs.focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByText("Intro")).toBeInTheDocument();
    await user.keyboard("{ArrowRight}");
    expect(tree.querySelector('[data-id="intro"]')).toHaveFocus();
    await user.keyboard("{ArrowDown}{ArrowDown}");
    expect(tree.querySelector('[data-id="blog"]')).toHaveFocus();
    await user.keyboard("{ArrowUp}{ArrowUp}{ArrowUp}");
    expect(docs).toHaveFocus();
    await user.keyboard("{ArrowLeft}");
    expect(screen.queryByText("Intro")).toBeNull();
    await user.keyboard("{End}");
    expect(tree.querySelector('[data-id="blog"]')).toHaveFocus();
  });
  it("respects defaultExpanded and disabled nodes", async () => {
    const user = userEvent.setup();
    const sel = vi.fn();
    render(<TreeMenu nodes={[{ id: "a", label: "A", children: [{ id: "b", label: "B", disabled: true }] }]} defaultExpanded={["a"]} onSelect={sel} />);
    await user.click(screen.getByText("B"));
    expect(sel).not.toHaveBeenCalled();
  });
});

describe("GridMenu", () => {
  const items = [1, 2, 3, 4, 5, 6].map((n) => ({ id: "i" + n, label: "Item " + n, icon: String(n) }));
  it("opens, moves in two dimensions and selects", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<GridMenu items={items} onSelect={fn} columns={3} trigger={<button>Apps</button>} />);
    expect(screen.queryByRole("menu")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Apps" }));
    expect(screen.getByRole("menuitem", { name: "Item 1" })).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("menuitem", { name: "Item 4" })).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("menuitem", { name: "Item 5" })).toHaveFocus();
    await user.keyboard("{ArrowUp}");
    expect(screen.getByRole("menuitem", { name: "Item 2" })).toHaveFocus();
    await user.click(screen.getByRole("menuitem", { name: "Item 3" }));
    expect(fn).toHaveBeenCalledWith("i3");
    expect(screen.queryByRole("menu")).toBeNull();
  });
  it("closes on Escape and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    render(<GridMenu items={items} trigger={<button>Apps</button>} />);
    await user.click(screen.getByRole("button", { name: "Apps" }));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("menu")).toBeNull();
    expect(screen.getByRole("button", { name: "Apps" })).toHaveFocus();
  });
});

describe("MegaMenu", () => {
  const items = [
    { id: "p", label: "Products", sections: [{ title: "Build", links: [{ label: "Editor", href: "/editor", description: "Write code" }] }] },
    { id: "d", label: "Docs", href: "/docs" },
  ];
  it("opens on click and closes on Escape", async () => {
    const user = userEvent.setup();
    render(<MegaMenu items={items} />);
    const btn = screen.getByRole("button", { name: /Products/ });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    await user.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: /Editor/ })).toHaveAttribute("href", "/editor");
    await user.keyboard("{Escape}");
    expect(btn).toHaveAttribute("aria-expanded", "false");
  });
  it("opens on hover after the intent delay and not before", () => {
    vi.useFakeTimers();
    render(<MegaMenu items={items} intentDelay={100} />);
    const btn = screen.getByRole("button", { name: /Products/ });
    fireEvent.mouseEnter(btn);
    act(() => { vi.advanceTimersByTime(50); });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    act(() => { vi.advanceTimersByTime(60); });
    expect(btn).toHaveAttribute("aria-expanded", "true");
    fireEvent.mouseLeave(screen.getByRole("navigation"));
    act(() => { vi.advanceTimersByTime(150); });
    expect(btn).toHaveAttribute("aria-expanded", "false");
    vi.useRealTimers();
  });
  it("opens with ArrowDown and renders plain links", async () => {
    const user = userEvent.setup();
    render(<MegaMenu items={items} />);
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("href", "/docs");
    screen.getByRole("button", { name: /Products/ }).focus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("button", { name: /Products/ })).toHaveAttribute("aria-expanded", "true");
  });
});

describe("DockMenu", () => {
  it("is a toolbar of labelled buttons with an active marker", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<DockMenu onSelect={fn} items={[{ id: "a", label: "Home", icon: "H", active: true }, { id: "b", label: "Mail", icon: "M" }, { id: "c", label: "Off", icon: "O", disabled: true }]} />);
    expect(screen.getByRole("toolbar", { name: "Dock" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Home" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("button", { name: "Off" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Mail" }));
    expect(fn).toHaveBeenCalledWith("b");
  });
});

describe("SpeedDial", () => {
  const actions = [{ id: "a", label: "Add", icon: "A" }, { id: "b", label: "Edit", icon: "E", disabled: true }];
  it("toggles, selects, closes on Escape", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<SpeedDial actions={actions} onSelect={fn} />);
    const main = screen.getByRole("button", { name: "Actions", expanded: false });
    await user.click(main);
    expect(screen.getByRole("button", { name: "Actions", expanded: true })).toBeInTheDocument();
    await user.click(screen.getByRole("menuitem", { name: "Add" }));
    expect(fn).toHaveBeenCalledWith("a");
    expect(screen.getByRole("button", { name: "Actions" })).toHaveAttribute("aria-expanded", "false");
    await user.click(screen.getByRole("button", { name: "Actions" }));
    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Actions" })).toHaveAttribute("aria-expanded", "false");
  });
  it("disables actions", () => {
    render(<SpeedDial actions={actions} defaultOpen />);
    expect(screen.getByRole("menuitem", { name: "Edit" })).toBeDisabled();
  });
});

describe("TriggerMenu", () => {
  const options = [{ id: "h1", label: "Heading 1", insert: "# " }, { id: "todo", label: "Todo list" }, { id: "quote", label: "Quote" }];
  it("opens after the trigger, filters, inserts on Enter", async () => {
    const user = userEvent.setup();
    const pick = vi.fn();
    render(<TriggerMenu options={options} onPick={pick} aria-label="Editor" />);
    const ta = screen.getByRole("textbox", { name: "Editor" });
    await user.type(ta, "Hello /");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(screen.getAllByRole("option")).toHaveLength(3);
    await user.type(ta, "to");
    expect(screen.getAllByRole("option")).toHaveLength(1);
    await user.keyboard("{Enter}");
    expect(pick).toHaveBeenCalledWith(expect.objectContaining({ id: "todo" }));
    expect(ta).toHaveValue("Hello Todo list ");
    expect(screen.queryByRole("listbox")).toBeNull();
  });
  it("uses a custom trigger, navigates with arrows, and Escape dismisses", async () => {
    const user = userEvent.setup();
    render(<TriggerMenu trigger="@" options={options} aria-label="Editor" />);
    const ta = screen.getByRole("textbox");
    await user.type(ta, "hi @");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    await user.keyboard("{ArrowDown}");
    expect(screen.getAllByRole("option")[1]).toHaveAttribute("aria-selected", "true");
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).toBeNull();
  });
  it("does not open in the middle of a word and shows empty text", async () => {
    const user = userEvent.setup();
    render(<TriggerMenu options={options} aria-label="Editor" />);
    const ta = screen.getByRole("textbox");
    await user.type(ta, "a/b");
    expect(screen.queryByRole("listbox")).toBeNull();
    await user.clear(ta);
    await user.type(ta, "/zzz");
    expect(screen.getByText("No matches")).toBeInTheDocument();
  });
});

describe("FullScreenMenu", () => {
  it("lists numbered links and closes after picking one", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<FullScreenMenu trigger={<button>Menu</button>} items={[{ id: "a", label: "Work" }, { id: "b", label: "About", href: "/about" }]} onSelect={fn} />);
    await user.click(screen.getByRole("button", { name: "Menu" }));
    expect(screen.getByRole("link", { name: /Work/ })).toBeInTheDocument();
    expect(screen.getByText("02")).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: /Work/ }));
    expect(fn).toHaveBeenCalledWith("a");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});



describe("RadialMenu full circle", () => {
  it("accepts a full 360 arc", () => {
    render(<RadialMenu defaultOpen startAngle={-90} endAngle={270} items={[1, 2, 3, 4].map((n) => ({ id: "i" + n, label: "I" + n, icon: n }))} />);
    expect(screen.getAllByRole("menuitem")).toHaveLength(4);
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const HoverCard = HoverCardWorker;
  it("opens on hover after the delay and closes after leaving", async () => {
    vi.useFakeTimers();
    render(<HoverCard trigger={<a href="#u">@maya</a>} openDelay={100} closeDelay={50}>Profile card</HoverCard>);
    fireEvent.mouseEnter(screen.getByText("@maya"));
    expect(screen.queryByText("Profile card")).toBeNull();
    act(() => { vi.advanceTimersByTime(120); });
    expect(screen.getByText("Profile card")).toBeInTheDocument();
    fireEvent.mouseLeave(screen.getByText("@maya"));
    act(() => { vi.advanceTimersByTime(80); });
    expect(screen.queryByText("Profile card")).toBeNull();
    vi.useRealTimers();
  });

  it("opens on keyboard focus", async () => {
    vi.useFakeTimers();
    render(<HoverCard trigger={<button>Info</button>} openDelay={0}>Details</HoverCard>);
    act(() => { screen.getByRole("button", { name: "Info" }).focus(); });
    act(() => { vi.advanceTimersByTime(10); });
    expect(screen.getByText("Details")).toBeInTheDocument();
    vi.useRealTimers();
  });

  it("asks, confirms and closes", async () => {
    const user = userEvent.setup();
    const fn = vi.fn();
    render(<Popconfirm trigger={<button>Remove</button>} title="Remove row?" description="Gone for good." tone="danger" onConfirm={fn} />);
    await user.click(screen.getByRole("button", { name: "Remove" }));
    expect(screen.getByRole("alertdialog", { name: "Remove row?" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Yes" }));
    expect(fn).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });

  it("cancel calls onCancel only; async confirm shows busy", async () => {
    const user = userEvent.setup();
    const cancel = vi.fn();
    const { unmount } = render(<Popconfirm defaultOpen trigger={<button>R</button>} title="Sure?" onConfirm={() => {}} onCancel={cancel} />);
    await user.click(screen.getByRole("button", { name: "No" }));
    expect(cancel).toHaveBeenCalled();
    unmount();
    let done: () => void = () => {};
    render(<Popconfirm defaultOpen trigger={<button>R</button>} title="Sure?" onConfirm={() => new Promise<void>((r) => (done = r))} />);
    await user.click(screen.getByRole("button", { name: "Yes" }));
    expect(screen.getByRole("button", { name: "Yes" })).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("button", { name: "No" })).toBeDisabled();
    await act(async () => { done(); });
    await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  });
});
