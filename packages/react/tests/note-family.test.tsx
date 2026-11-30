import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { NoteCard, NoteCheckRow, NoteCallout, NoteLinkBlock, NoteMentionList, NoteDiffRow, NoteTagInput, NoteBacklinkRow, NoteFigure, NoteCodeBlock, NoteToggleBlock, NoteReminderChip, noteDiff, noteDiffStats, noteFilterPeople, noteDueState, noteAddTag, noteLineCount, noteHost } from "../src/notes";

describe("note utils", () => {
  it("diffs words", () => {
    const p = noteDiff("the quick fox", "the slow fox jumps");
    expect(p.filter((x) => x.kind === "del").map((x) => x.text.trim())).toEqual(["quick"]);
    expect(p.filter((x) => x.kind === "add").map((x) => x.text.trim())).toEqual(["slow", "jumps"]);
    expect(p.map((x) => x.text).join("")).toContain("fox");
    expect(noteDiff("a b", "a b")).toEqual([{ text: "a b", kind: "same" }]);
    expect(noteDiff("", "")).toEqual([]);
    expect(noteDiffStats(noteDiff("a b c", "a x"))).toEqual({ added: 1, removed: 2 });
  });
  it("filters people", () => {
    const ppl = [{ id: "1", name: "Dana Ray", handle: "dray" }, { id: "2", name: "Ana Lu" }, { id: "3", name: "Bo" }];
    expect(noteFilterPeople(ppl, "").length).toBe(3);
    expect(noteFilterPeople(ppl, "@ana").map((p) => p.id)).toEqual(["2", "1"]);
    expect(noteFilterPeople(ppl, "dray")[0].id).toBe("1");
    expect(noteFilterPeople(ppl, "zzz")).toEqual([]);
  });
  it("finds due state", () => {
    const now = new Date(2026, 5, 10, 15);
    expect(noteDueState(new Date(2026, 5, 9, 23), now)).toBe("overdue");
    expect(noteDueState(new Date(2026, 5, 10, 1), now)).toBe("today");
    expect(noteDueState(new Date(2026, 5, 12), now)).toBe("soon");
    expect(noteDueState(new Date(2026, 5, 13), now)).toBe("later");
  });
  it("adds tags", () => {
    expect(noteAddTag(["a"], " #B ")).toEqual(["a", "B"]);
    expect(noteAddTag(["a"], "A")).toEqual(["a"]);
    expect(noteAddTag(["a"], "  ")).toEqual(["a"]);
  });
  it("counts lines and hosts", () => {
    expect(noteLineCount("")).toBe(0);
    expect(noteLineCount("a")).toBe(1);
    expect(noteLineCount("a\nb\n")).toBe(2);
    expect(noteHost("https://www.example.com/x")).toBe("example.com");
    expect(noteHost("nope")).toBe("nope");
  });
});

describe("NoteCard", () => {
  it("renders tags, overflow and pin toggle", async () => {
    const onPin = vi.fn();
    const ref = React.createRef<HTMLElement>();
    render(<NoteCard ref={ref} title="Plan" excerpt="Text" tags={["a", "b", "c", "d"]} onPinChange={onPin} className="x" />);
    expect(ref.current?.className).toContain("x");
    expect(screen.getByText("+1 more")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Pin Plan" }));
    expect(onPin).toHaveBeenCalledWith(true);
  });
  it("shows pinned state and opens", async () => {
    const onOpen = vi.fn();
    render(<NoteCard title="Plan" pinned onPinChange={() => {}} onOpen={onOpen} />);
    expect(screen.getByRole("button", { name: "Unpin Plan" }).getAttribute("aria-pressed")).toBe("true");
    await userEvent.click(screen.getByRole("button", { name: "Plan" }));
    expect(onOpen).toHaveBeenCalled();
  });
  it("handles no tags", () => { render(<NoteCard title="Bare" pinned />); expect(screen.getByText("Pinned")).toBeTruthy(); });
});

describe("NoteCheckRow", () => {
  it("toggles and moves with arrows", async () => {
    const on = vi.fn(); const mv = vi.fn();
    render(<NoteCheckRow text="Milk" checked={false} onCheckedChange={on} onMove={mv} />);
    await userEvent.click(screen.getByLabelText("Milk"));
    expect(on).toHaveBeenCalledWith(true);
    const h = screen.getByRole("button", { name: /Drag to reorder: Milk/ });
    fireEvent.keyDown(h, { key: "ArrowUp" }); fireEvent.keyDown(h, { key: "ArrowDown" });
    expect(mv.mock.calls).toEqual([[-1], [1]]);
  });
  it("strikes checked text", () => { render(<NoteCheckRow text="Done" checked onCheckedChange={() => {}} />); expect(screen.getByText("Done").className).toContain("line-through"); });
});

describe("NoteCallout", () => {
  it("has a note role and tone label", () => {
    render(<NoteCallout tone="warning" title="Careful">Body</NoteCallout>);
    expect(screen.getByRole("note").textContent).toContain("Warning: Careful");
  });
  it("defaults to info", () => { render(<NoteCallout>Just text</NoteCallout>); expect(screen.getByRole("note").textContent).toContain("Info"); });
});

describe("NoteLinkBlock", () => {
  it("shows host and removes", async () => {
    const rm = vi.fn();
    render(<NoteLinkBlock href="https://www.example.com/a" title="Ex" description="d" image="/i.png" onRemove={rm} />);
    expect(screen.getByText("example.com")).toBeTruthy();
    expect(screen.getByRole("link").getAttribute("href")).toBe("https://www.example.com/a");
    await userEvent.click(screen.getByRole("button", { name: "Remove link Ex" }));
    expect(rm).toHaveBeenCalled();
  });
});

describe("NoteMentionList", () => {
  const ppl = [{ id: "1", name: "Ana", handle: "ana" }, { id: "2", name: "Ben" }];
  it("selects with keyboard", () => {
    const sel = vi.fn(); const close = vi.fn();
    render(<NoteMentionList people={ppl} onSelect={sel} onClose={close} />);
    const lb = screen.getByRole("listbox");
    fireEvent.keyDown(lb, { key: "ArrowDown" });
    expect(screen.getAllByRole("option")[1].getAttribute("aria-selected")).toBe("true");
    fireEvent.keyDown(lb, { key: "Enter" });
    expect(sel).toHaveBeenCalledWith(ppl[1]);
    fireEvent.keyDown(lb, { key: "ArrowUp" }); fireEvent.keyDown(lb, { key: "ArrowUp" });
    expect(screen.getAllByRole("option")[1].getAttribute("aria-selected")).toBe("true");
    fireEvent.keyDown(lb, { key: "Escape" });
    expect(close).toHaveBeenCalled();
  });
  it("filters, clicks and shows empty", async () => {
    const sel = vi.fn();
    const { rerender } = render(<NoteMentionList people={ppl} query="be" onSelect={sel} />);
    await userEvent.click(screen.getByRole("option", { name: /Ben/ }));
    expect(sel).toHaveBeenCalledWith(ppl[1]);
    rerender(<NoteMentionList people={ppl} query="zz" onSelect={sel} emptyText="Nobody" />);
    expect(screen.getByText("Nobody")).toBeTruthy();
    fireEvent.keyDown(screen.getByRole("listbox"), { key: "Enter" });
    expect(sel).toHaveBeenCalledTimes(1);
  });
});

describe("NoteDiffRow", () => {
  it("marks adds and removals as text", async () => {
    const rs = vi.fn();
    const { container } = render(<NoteDiffRow before="one two" after="one three" author="Ana" time="Today" onRestore={rs} />);
    expect(container.querySelector("ins")?.textContent).toContain("three");
    expect(container.querySelector("del")?.textContent).toContain("two");
    expect(container.textContent).toContain("[added:");
    expect(screen.getByText(/\+1/).textContent).toContain("−1");
    await userEvent.click(screen.getByRole("button", { name: "Restore this version" }));
    expect(rs).toHaveBeenCalled();
  });
  it("defaults author", () => { render(<NoteDiffRow before="" after="" />); expect(screen.getByText("Unknown")).toBeTruthy(); });
});

describe("NoteTagInput", () => {
  function Host() { const [t, setT] = React.useState<string[]>(["x"]); return <NoteTagInput tags={t} onChange={setT} />; }
  it("adds with Enter and comma, removes with Backspace and button", async () => {
    render(<Host />);
    const input = screen.getByLabelText("Add tag");
    await userEvent.type(input, "#idea{Enter}");
    expect(screen.getByText("#idea")).toBeTruthy();
    await userEvent.type(input, "ok,");
    expect(screen.getByText("#ok")).toBeTruthy();
    await userEvent.type(input, "{Backspace}");
    expect(screen.queryByText("#ok")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Remove tag x" }));
    expect(screen.queryByText("#x")).toBeNull();
  });
  it("ignores duplicates and adds on blur", async () => {
    const ch = vi.fn();
    render(<NoteTagInput tags={["a"]} onChange={ch} />);
    const input = screen.getByLabelText("Add tag");
    await userEvent.type(input, "A{Enter}");
    expect(ch).toHaveBeenLastCalledWith(["a"]);
    await userEvent.type(input, "b");
    await userEvent.tab();
    expect(ch).toHaveBeenLastCalledWith(["a", "b"]);
  });
});

describe("NoteBacklinkRow", () => {
  it("highlights the term and pluralizes", () => {
    const { container } = render(<NoteBacklinkRow title="Trip" snippet="Plan the Kyoto trip" term="kyoto" mentions={2} />);
    expect(container.querySelector("mark")?.textContent).toBe("Kyoto");
    expect(screen.getByText("2 mentions")).toBeTruthy();
  });
  it("handles missing term, no match and one mention", async () => {
    const open = vi.fn();
    const { container } = render(<NoteBacklinkRow title="A" snippet="abc" term="zz" mentions={1} onOpen={open} />);
    expect(container.querySelector("mark")).toBeNull();
    expect(screen.getByText("1 mention")).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "A" }));
    expect(open).toHaveBeenCalled();
  });
});

describe("NoteFigure", () => {
  it("warns without alt", () => {
    render(<NoteFigure src="/a.png" caption="Cap" />);
    expect(screen.getByRole("status").textContent).toContain("No alt text");
    expect(screen.getByText("Cap")).toBeTruthy();
  });
  it("does not warn with alt", () => { render(<NoteFigure src="/a.png" alt="A chart" />); expect(screen.queryByRole("status")).toBeNull(); expect(screen.getByAltText("A chart")).toBeTruthy(); });
});

describe("NoteCodeBlock", () => {
  it("copies and resets", () => {
    vi.useFakeTimers();
    const cp = vi.fn();
    render(<NoteCodeBlock code={"a\nb"} language="ts" onCopy={cp} copiedMs={500} />);
    expect(screen.getByText("2 lines")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(cp).toHaveBeenCalledWith("a\nb");
    expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy();
    act(() => { vi.advanceTimersByTime(600); });
    expect(screen.getByRole("button", { name: "Copy" })).toBeTruthy();
    vi.useRealTimers();
  });
  it("defaults language and singular line", () => { render(<NoteCodeBlock code="x" />); expect(screen.getByText("text")).toBeTruthy(); expect(screen.getByText("1 line")).toBeTruthy(); });
});

describe("NoteToggleBlock", () => {
  it("toggles uncontrolled", async () => {
    const ch = vi.fn();
    render(<NoteToggleBlock title="More" onOpenChange={ch}>Hidden</NoteToggleBlock>);
    const b = screen.getByRole("button", { name: /More/ });
    expect(b.getAttribute("aria-expanded")).toBe("false");
    await userEvent.click(b);
    expect(b.getAttribute("aria-expanded")).toBe("true");
    expect(ch).toHaveBeenCalledWith(true);
  });
  it("respects controlled open", async () => {
    render(<NoteToggleBlock title="T" open>Body</NoteToggleBlock>);
    await userEvent.click(screen.getByRole("button", { name: /T/ }));
    expect(screen.getByRole("button", { name: /T/ }).getAttribute("aria-expanded")).toBe("true");
  });
});

describe("NoteReminderChip", () => {
  it("shows state text and clears", async () => {
    const clr = vi.fn();
    const now = new Date(2026, 5, 10, 12);
    const { rerender } = render(<NoteReminderChip due={new Date(2026, 5, 8)} now={now} onClear={clr} />);
    expect(screen.getByText(/Overdue/)).toBeTruthy();
    await userEvent.click(screen.getByRole("button", { name: "Clear reminder" }));
    expect(clr).toHaveBeenCalled();
    rerender(<NoteReminderChip due={new Date(2026, 5, 10)} now={now} />);
    expect(screen.getByText(/Due today/)).toBeTruthy();
    rerender(<NoteReminderChip due={new Date(2026, 6, 10)} now={now} />);
    expect(screen.getByText(/^Due ·/)).toBeTruthy();
  });
  it("forwards ref", () => { const r = React.createRef<HTMLDivElement>(); render(<NoteReminderChip ref={r} due={new Date()} />); expect(r.current).toBeTruthy(); });
});
