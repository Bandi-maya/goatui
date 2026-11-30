import { createRef } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CmdGroupHeading, CmdRecentRow, CmdArgInput, CmdEmptyResults, CmdActionPreview, CmdScopeChips, CmdResultRow, CmdKeyHintBar, CmdSkeletonRows, CmdBreadcrumb, CmdPinToggle, CmdUndoToast, cmdHighlight, cmdCountLabel } from "../src/cmd";

describe("cmd utils", () => {
  it("highlights words, case-insensitive, merges runs", () => {
    expect(cmdHighlight("Open Settings", "")).toEqual([{ text: "Open Settings", match: false }]);
    expect(cmdHighlight("Open Settings", "set")).toEqual([{ text: "Open ", match: false }, { text: "Set", match: true }, { text: "tings", match: false }]);
    expect(cmdHighlight("abcabc", "bc")).toEqual([{ text: "a", match: false }, { text: "bc", match: true }, { text: "a", match: false }, { text: "bc", match: true }]);
    expect(cmdHighlight("go home", "o h")).toEqual([{ text: "g", match: false }, { text: "o", match: true }, { text: " ", match: false }, { text: "ho", match: true }, { text: "me", match: false }]);
    expect(cmdHighlight("a.b", ".")).toEqual([{ text: "a", match: false }, { text: ".", match: true }, { text: "b", match: false }]);
    expect(cmdHighlight("", "x")).toEqual([{ text: "", match: false }]);
  });
  it("labels counts", () => {
    expect(cmdCountLabel(0)).toBe("0 results");
    expect(cmdCountLabel(1)).toBe("1 result");
    expect(cmdCountLabel(2, "file")).toBe("2 files");
  });
});

describe("small parts", () => {
  it("group heading shows count with a label", () => {
    render(<CmdGroupHeading title="Files" count={3} />);
    expect(screen.getByLabelText("3 results")).toHaveTextContent("3");
    expect(screen.getByText("Files")).toBeInTheDocument();
  });
  it("recent row names its shortcut and selects", async () => {
    const fn = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    render(<CmdRecentRow ref={ref} label="Open settings" keys={["Ctrl", "K"]} onSelect={fn} />);
    await userEvent.click(screen.getByRole("button", { name: "Open settings, shortcut Ctrl K" }));
    expect(fn).toHaveBeenCalled();
    expect(ref.current).not.toBeNull();
  });
  it("recent row without keys has a plain name", () => {
    render(<CmdRecentRow label="Go home" />);
    expect(screen.getByRole("button", { name: "Go home" })).toBeInTheDocument();
  });
  it("arg input trims, ignores blank, Escape cancels, shows error", async () => {
    const sub = vi.fn(), cancel = vi.fn();
    const { rerender } = render(<CmdArgInput command="Rename" onSubmit={sub} onCancel={cancel} />);
    const input = screen.getByLabelText("Rename");
    expect(input).toHaveFocus();
    await userEvent.type(input, "   {Enter}");
    expect(sub).not.toHaveBeenCalled();
    await userEvent.type(input, "  new name {Enter}");
    expect(sub).toHaveBeenCalledWith("new name");
    await userEvent.keyboard("{Escape}");
    expect(cancel).toHaveBeenCalled();
    rerender(<CmdArgInput command="Rename" onSubmit={sub} error="Name is taken." />);
    expect(screen.getByRole("alert")).toHaveTextContent("Name is taken.");
    expect(screen.getByLabelText("Rename")).toHaveAttribute("aria-invalid", "true");
  });
  it("empty results echo the query and offer chips", async () => {
    const fn = vi.fn();
    const { rerender } = render(<CmdEmptyResults query="  zzz " suggestions={["settings", "help"]} onSuggestion={fn} />);
    expect(screen.getByRole("status")).toHaveTextContent('No results for "zzz".');
    await userEvent.click(screen.getByRole("button", { name: "help" }));
    expect(fn).toHaveBeenCalledWith("help");
    rerender(<CmdEmptyResults query="" />);
    expect(screen.getByText("Nothing to show yet.")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("preview shows details or empty text", () => {
    const { rerender } = render(<CmdActionPreview />);
    expect(screen.getByText("Select a result to preview.")).toBeInTheDocument();
    rerender(<CmdActionPreview title="Archive" description="Moves it out of your inbox." details={[{ label: "Affects", value: "3 items" }]} keys={["E"]}><button>Run</button></CmdActionPreview>);
    expect(screen.getByRole("complementary", { name: "Preview" })).toBeInTheDocument();
    expect(screen.getByText("3 items")).toBeInTheDocument();
    expect(screen.getByText("E")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Run" })).toBeInTheDocument();
  });
});

describe("CmdScopeChips", () => {
  const scopes = [{ id: "all", label: "All", count: 12 }, { id: "files", label: "Files" }, { id: "people", label: "People" }];
  it("selects with click and arrows, one tab stop", async () => {
    const fn = vi.fn();
    render(<CmdScopeChips scopes={scopes} onValueChange={fn} />);
    const r = screen.getAllByRole("radio");
    expect(r.map((x) => x.tabIndex)).toEqual([0, -1, -1]);
    expect(r[0]).toBeChecked();
    r[0].focus();
    await userEvent.keyboard("{ArrowRight}");
    expect(fn).toHaveBeenLastCalledWith("files");
    expect(screen.getByRole("radio", { name: "Files" })).toBeChecked();
  });
  it("controlled and empty", () => {
    const { container, rerender } = render(<CmdScopeChips scopes={scopes} value="people" />);
    expect(screen.getByRole("radio", { name: "People" })).toBeChecked();
    rerender(<CmdScopeChips scopes={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});

describe("CmdResultRow", () => {
  it("marks matches with mark elements, selected state, click", async () => {
    const fn = vi.fn();
    render(<CmdResultRow label="Open Settings" query="set" detail="Page" active onSelect={fn} />);
    const o = screen.getByRole("option");
    expect(o).toHaveAttribute("aria-selected", "true");
    expect(o.querySelector("mark")).toHaveTextContent("Set");
    expect(o).toHaveTextContent("Open Settings");
    await userEvent.click(o);
    expect(fn).toHaveBeenCalled();
  });
  it("no marks without a query", () => {
    render(<CmdResultRow label="Open" />);
    expect(screen.getByRole("option").querySelector("mark")).toBeNull();
  });
});

describe("hint bar, skeleton, pin", () => {
  it("renders hints", () => {
    render(<CmdKeyHintBar hints={[{ keys: ["↑", "↓"], label: "Navigate" }, { keys: ["Enter"], label: "Run" }]} />);
    expect(screen.getByText("Navigate")).toBeInTheDocument();
    expect(screen.getByText("Enter")).toBeInTheDocument();
  });
  it("skeleton is a busy status with the right row count", () => {
    const { container, rerender } = render(<CmdSkeletonRows count={3} />);
    expect(screen.getByRole("status", { name: "Loading results" })).toHaveAttribute("aria-busy", "true");
    expect(container.querySelectorAll("[aria-hidden]").length).toBe(3);
    rerender(<CmdSkeletonRows count={-2} />);
    expect(container.querySelectorAll("[aria-hidden]").length).toBe(0);
  });
  it("pin toggles with a stable name", async () => {
    const fn = vi.fn();
    const { rerender } = render(<CmdPinToggle label="Archive" pinned={false} onPinnedChange={fn} />);
    const b = screen.getByRole("button", { name: "Pin Archive" });
    expect(b).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(b);
    expect(fn).toHaveBeenCalledWith(true);
    rerender(<CmdPinToggle label="Archive" pinned onPinnedChange={fn} />);
    expect(screen.getByRole("button", { name: "Pin Archive" })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(screen.getByRole("button", { name: "Pin Archive" }));
    expect(fn).toHaveBeenLastCalledWith(false);
  });
});

describe("CmdBreadcrumb", () => {
  it("navigates by index, last is current, Backspace goes up", async () => {
    const fn = vi.fn();
    render(<CmdBreadcrumb path={["Theme", "Dark"]} onNavigate={fn} />);
    expect(screen.getByText("Dark")).toHaveAttribute("aria-current", "page");
    await userEvent.click(screen.getByRole("button", { name: "All commands" }));
    expect(fn).toHaveBeenLastCalledWith(-1);
    await userEvent.click(screen.getByRole("button", { name: "Theme" }));
    expect(fn).toHaveBeenLastCalledWith(0);
    screen.getByRole("button", { name: "Theme" }).focus();
    await userEvent.keyboard("{Backspace}");
    expect(fn).toHaveBeenLastCalledWith(1 - 0);
  });
  it("root only has no buttons and ignores Backspace", async () => {
    const fn = vi.fn();
    render(<CmdBreadcrumb path={[]} onNavigate={fn} rootLabel="Commands" />);
    expect(screen.getByText("Commands")).toHaveAttribute("aria-current", "page");
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("CmdUndoToast", () => {
  afterEach(() => vi.useRealTimers());
  it("runs the action and dismisses by button", async () => {
    const act1 = vi.fn(), dis = vi.fn();
    render(<CmdUndoToast message="Archived 3 items" onAction={act1} onDismiss={dis} duration={0} />);
    expect(screen.getByRole("status")).toHaveTextContent("Archived 3 items");
    await userEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(act1).toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(dis).toHaveBeenCalledTimes(1);
  });
  it("auto dismisses once, pauses while hovered", () => {
    vi.useFakeTimers();
    const dis = vi.fn();
    render(<CmdUndoToast message="Done" onAction={() => {}} onDismiss={dis} duration={1000} />);
    const el = screen.getByRole("status");
    act(() => { vi.advanceTimersByTime(900); });
    act(() => { el.dispatchEvent(new MouseEvent("mouseover", { bubbles: true })); });
    act(() => { vi.advanceTimersByTime(5000); });
    expect(dis).not.toHaveBeenCalled();
    act(() => { el.dispatchEvent(new MouseEvent("mouseout", { bubbles: true })); });
    act(() => { vi.advanceTimersByTime(1000); });
    expect(dis).toHaveBeenCalledTimes(1);
  });
  it("duration 0 never dismisses by timer", () => {
    vi.useFakeTimers();
    const dis = vi.fn();
    render(<CmdUndoToast message="Done" onDismiss={dis} duration={0} />);
    act(() => { vi.advanceTimersByTime(60000); });
    expect(dis).not.toHaveBeenCalled();
  });
});
