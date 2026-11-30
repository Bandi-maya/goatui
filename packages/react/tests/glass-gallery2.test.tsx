import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import {
  GlassSegmentedControl, GlassTooltip, GlassAccordion, GlassDropdownMenu, GlassFilterBar, GlassRating, GlassDropzone, GlassFileList,
  GlassSwatchPicker, GlassCopyField, GlassImageCard, GlassAudioRow, GlassCompareSlider, GlassStatDelta, GlassTeamGrid, GlassLogoCloud,
  GlassTimeline, GlassProfileCard,
} from "../src";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} unobserve() {} });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null as never);
});

const segs = [{ value: "day", label: "Day" }, { value: "week", label: "Week" }, { value: "month", label: "Month", disabled: true }, { value: "year", label: "Year" }];

describe("display", () => {
  it("segmented control: arrows skip disabled, click selects", () => {
    const fn = vi.fn();
    render(<GlassSegmentedControl label="Range" segments={segs} defaultValue="week" onValueChange={fn} />);
    const group = screen.getByRole("radiogroup", { name: "Range" });
    expect(screen.getByRole("radio", { name: "Week" })).toHaveAttribute("aria-checked", "true");
    fireEvent.keyDown(group, { key: "ArrowRight" });
    expect(fn).toHaveBeenLastCalledWith("year");
    fireEvent.keyDown(group, { key: "ArrowLeft" });
    expect(fn).toHaveBeenLastCalledWith("week");
    fireEvent.click(screen.getByRole("radio", { name: "Day" }));
    expect(fn).toHaveBeenLastCalledWith("day");
    expect(screen.getByRole("radio", { name: "Month" })).toBeDisabled();
  });
  it("tooltip shows on focus and hover, hides on Escape and blur", () => {
    render(<GlassTooltip content="About glass"><button>Info</button></GlassTooltip>);
    const btn = screen.getByRole("button", { name: "Info" });
    expect(screen.queryByRole("tooltip")).toBeNull();
    fireEvent.focus(btn);
    expect(screen.getByRole("tooltip")).toHaveTextContent("About glass");
    expect(btn).toHaveAttribute("aria-describedby", screen.getByRole("tooltip").id);
    fireEvent.keyDown(btn, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).toBeNull();
    fireEvent.mouseEnter(btn.parentElement!);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    fireEvent.mouseLeave(btn.parentElement!);
    expect(screen.queryByRole("tooltip")).toBeNull();
  });
  const items = [{ id: "a", title: "First", content: "Answer A" }, { id: "b", title: "Second", content: "Answer B" }];
  it("accordion single mode keeps one open", () => {
    render(<GlassAccordion items={items} defaultValue={["a"]} />);
    const a = screen.getByRole("button", { name: "First" }), b = screen.getByRole("button", { name: "Second" });
    expect(a).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Answer A")).toBeVisible();
    fireEvent.click(b);
    expect(a).toHaveAttribute("aria-expanded", "false");
    expect(b).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Answer A")).not.toBeVisible();
    expect(b).toHaveAttribute("aria-controls", screen.getByText("Answer B").id);
    fireEvent.click(b);
    expect(b).toHaveAttribute("aria-expanded", "false");
  });
  it("accordion multiple mode opens several", () => {
    render(<GlassAccordion type="multiple" items={items} />);
    fireEvent.click(screen.getByRole("button", { name: "First" }));
    fireEvent.click(screen.getByRole("button", { name: "Second" }));
    expect(screen.getByText("Answer A")).toBeVisible();
    expect(screen.getByText("Answer B")).toBeVisible();
  });
});

describe("actions", () => {
  const mk = () => {
    const open = vi.fn(), del = vi.fn();
    render(<GlassDropdownMenu label="Options" items={[{ id: "o", label: "Open", onSelect: open }, { id: "x", label: "Locked", disabled: true }, { id: "d", label: "Delete", danger: true, onSelect: del }]} />);
    return { open, del, trigger: screen.getByRole("button", { name: "Options" }) };
  };
  it("opens, moves with arrows skipping disabled, selects with Enter-click and closes", () => {
    const { del, trigger } = mk();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const menu = screen.getByRole("menu", { name: "Options" });
    expect(within(menu).getAllByRole("menuitem")).toHaveLength(3);
    expect(screen.getByRole("menuitem", { name: "Open" })).toHaveAttribute("tabindex", "0");
    fireEvent.keyDown(menu, { key: "ArrowDown" });
    expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveAttribute("tabindex", "0");
    fireEvent.click(screen.getByRole("menuitem", { name: "Delete" }));
    expect(del).toHaveBeenCalled();
    expect(screen.queryByRole("menu")).toBeNull();
    expect(trigger).toHaveFocus();
  });
  it("Escape closes and returns focus, outside click closes", () => {
    const { trigger } = mk();
    fireEvent.click(trigger);
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
    expect(trigger).toHaveFocus();
    fireEvent.click(trigger);
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole("menu")).toBeNull();
  });
  it("ArrowDown on the trigger opens it; End goes to the last item", () => {
    const { trigger } = mk();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    const menu = screen.getByRole("menu");
    fireEvent.keyDown(menu, { key: "End" });
    expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveAttribute("tabindex", "0");
    fireEvent.keyDown(menu, { key: "Home" });
    expect(screen.getByRole("menuitem", { name: "Open" })).toHaveAttribute("tabindex", "0");
  });
});

describe("inputs", () => {
  const opts = [{ value: "all", label: "All" }, { value: "a", label: "Glass" }, { value: "b", label: "Forms" }];
  it("filter bar multiple mode with an all chip", () => {
    const fn = vi.fn();
    render(<GlassFilterBar label="Filters" options={opts} allValue="all" onValueChange={fn} />);
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Glass" }));
    expect(fn).toHaveBeenLastCalledWith(["a"]);
    fireEvent.click(screen.getByRole("button", { name: "Forms" }));
    expect(fn).toHaveBeenLastCalledWith(["a", "b"]);
    fireEvent.click(screen.getByRole("button", { name: "Glass" }));
    fireEvent.click(screen.getByRole("button", { name: "Forms" }));
    expect(fn).toHaveBeenLastCalledWith(["all"]);
  });
  it("filter bar single mode replaces", () => {
    render(<GlassFilterBar label="F" mode="single" options={opts} defaultValue={["a"]} />);
    fireEvent.click(screen.getByRole("button", { name: "Forms" }));
    expect(screen.getByRole("button", { name: "Forms" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Glass" })).toHaveAttribute("aria-pressed", "false");
  });
  it("rating sets by click and arrow keys, clamps, and supports read only", () => {
    const fn = vi.fn();
    const { rerender } = render(<GlassRating defaultValue={3} onValueChange={fn} />);
    fireEvent.click(screen.getByRole("radio", { name: "5 stars" }));
    expect(fn).toHaveBeenLastCalledWith(5);
    const five = screen.getByRole("radio", { name: "5 stars" });
    fireEvent.keyDown(five, { key: "ArrowRight" });
    expect(fn).toHaveBeenLastCalledWith(5);
    fireEvent.keyDown(five, { key: "ArrowLeft" });
    expect(fn).toHaveBeenLastCalledWith(4);
    expect(screen.getByText("4/5")).toBeInTheDocument();
    rerender(<GlassRating value={2} readOnly />);
    expect(screen.getByRole("radio", { name: "1 star" })).toBeDisabled();
    expect(screen.getByRole("radiogroup")).toHaveAttribute("aria-readonly", "true");
  });
  it("dropzone accepts by type and size and lists rejects", () => {
    const fn = vi.fn();
    const { container } = render(<GlassDropzone accept="image/*,.pdf" maxSize={100} onFiles={fn} />);
    const input = container.querySelector("input[type=file]") as HTMLInputElement;
    const ok = new File(["x"], "a.png", { type: "image/png" });
    const wrong = new File(["x"], "b.exe", { type: "application/x-msdownload" });
    const big = new File([new Uint8Array(500)], "c.pdf", { type: "application/pdf" });
    fireEvent.change(input, { target: { files: [ok, wrong, big] } });
    expect(fn).toHaveBeenCalledWith([ok]);
    expect(screen.getByText("b.exe: type not allowed")).toBeInTheDocument();
    expect(screen.getByText("c.pdf: too large")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });
  it("dropzone handles a drop and ignores it when disabled", () => {
    const fn = vi.fn();
    const { container, rerender } = render(<GlassDropzone onFiles={fn} />);
    const label = container.querySelector("label")!;
    const f = new File(["x"], "d.txt", { type: "text/plain" });
    fireEvent.drop(label, { dataTransfer: { files: [f] } });
    expect(fn).toHaveBeenCalledWith([f]);
    fn.mockClear();
    rerender(<GlassDropzone onFiles={fn} disabled />);
    fireEvent.drop(container.querySelector("label")!, { dataTransfer: { files: [f] } });
    expect(fn).not.toHaveBeenCalled();
  });
  it("dropzone single mode keeps one file", () => {
    const fn = vi.fn();
    const { container } = render(<GlassDropzone multiple={false} onFiles={fn} />);
    const a = new File(["x"], "a.txt"), b = new File(["x"], "b.txt");
    fireEvent.change(container.querySelector("input")!, { target: { files: [a, b] } });
    expect(fn).toHaveBeenCalledWith([a]);
  });
});

describe("file", () => {
  it("file list selects a row", () => {
    const fn = vi.fn();
    render(<GlassFileList files={[{ id: "1", name: "a.tsx", size: "4 KB" }, { id: "2", name: "b.tsx" }]} defaultSelectedId="1" onSelectedChange={fn} />);
    expect(screen.getByRole("list", { name: "Files" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /a\.tsx/ })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: /b\.tsx/ }));
    expect(fn).toHaveBeenCalledWith("2");
    expect(screen.getByRole("button", { name: /a\.tsx/ })).toHaveAttribute("aria-pressed", "false");
  });
  it("swatch picker uses native radios and shows the name", () => {
    const fn = vi.fn();
    render(<GlassSwatchPicker onValueChange={fn} swatches={[{ id: "o", label: "Ocean", color: "#38bdf8" }, { id: "s", label: "Sand", color: "#d6c7a1" }]} />);
    expect(screen.getByRole("radio", { name: "Ocean" })).toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: "Sand" }));
    expect(fn).toHaveBeenCalledWith("s");
    expect(screen.getByText("Sand", { selector: "span[aria-live]" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Accent" })).toBeInTheDocument();
  });
  it("copy field copies and reports", async () => {
    const write = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText: write } });
    const fn = vi.fn();
    render(<GlassCopyField value="npx goatui add glass" onCopied={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(write).toHaveBeenCalledWith("npx goatui add glass");
    expect(await screen.findByRole("button", { name: "Copied" })).toBeInTheDocument();
    expect(fn).toHaveBeenCalledWith("npx goatui add glass");
  });
});

describe("media", () => {
  it("image card shows the image and an optional like toggle", () => {
    const fn = vi.fn();
    const { rerender } = render(<GlassImageCard src="/a.png" alt="Aurora" title="Aurora 04" subtitle="800 x 600" onLikedChange={fn} />);
    expect(screen.getByAltText("Aurora")).toHaveAttribute("src", "/a.png");
    fireEvent.click(screen.getByRole("button", { name: "Like" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Like" })).toHaveAttribute("aria-pressed", "true");
    rerender(<GlassImageCard alt="Aurora" title="Aurora 04" />);
    expect(screen.queryByRole("button", { name: "Like" })).toBeNull();
    expect(screen.getByRole("img", { name: "Aurora" })).toBeInTheDocument();
  });
  it("audio row toggles and drives a real audio element", () => {
    const play = vi.fn().mockResolvedValue(undefined), pause = vi.fn();
    Object.defineProperty(HTMLMediaElement.prototype, "play", { configurable: true, value: play });
    Object.defineProperty(HTMLMediaElement.prototype, "pause", { configurable: true, value: pause });
    const fn = vi.fn();
    const { container } = render(<GlassAudioRow title="Walkthrough" duration="2:41" src="/a.mp3" onPlayingChange={fn} />);
    const btn = screen.getByRole("button", { name: "Play Walkthrough" });
    fireEvent.click(btn);
    expect(fn).toHaveBeenLastCalledWith(true);
    expect(play).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Pause Walkthrough" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.ended(container.querySelector("audio")!);
    expect(pause).toHaveBeenCalled();
    expect(screen.getByText("2:41")).toBeInTheDocument();
  });
  it("compare slider is a range that moves the divider", () => {
    const fn = vi.fn();
    render(<GlassCompareSlider before="Flat" after="Glass" label="Style" defaultValue={30} onValueChange={fn} />);
    const r = screen.getByRole("slider", { name: "Style" });
    expect(r).toHaveValue("30");
    fireEvent.change(r, { target: { value: "70" } });
    expect(fn).toHaveBeenCalledWith(70);
    expect(screen.getByText("Flat")).toHaveStyle({ clipPath: "inset(0 30% 0 0)" });
  });
  it("stat delta links label, value and spoken trend", () => {
    const { rerender } = render(<GlassStatDelta label="Components" value="104" delta="+9 this week" />);
    expect(screen.getByText("Components")).toBeInTheDocument();
    expect(screen.getByText("104")).toBeInTheDocument();
    expect(screen.getByText("up:")).toHaveClass("sr-only");
    rerender(<GlassStatDelta label="Bundle" value="41 kB" delta="-2 kB" trend="down" />);
    expect(screen.getByText("down:")).toBeInTheDocument();
    rerender(<GlassStatDelta label="x" value="1" />);
    expect(screen.queryByText(/up:|down:/)).toBeNull();
  });
});

describe("social", () => {
  it("team grid lists members with derived initials", () => {
    render(<GlassTeamGrid members={[{ name: "Ananya Rao", role: "Design lead" }, { name: "Vikram", initials: "VX" }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("AR")).toBeInTheDocument();
    expect(screen.getByText("VX")).toBeInTheDocument();
    expect(screen.getByText("Design lead")).toBeInTheDocument();
  });
  it("logo cloud shows names and keeps the name for logo nodes", () => {
    render(<GlassLogoCloud label="Trusted by" logos={[{ name: "Northwind" }, { name: "Helios", logo: <svg data-testid="l" /> }]} />);
    expect(screen.getByText("Trusted by")).toBeInTheDocument();
    expect(screen.getByText("Northwind")).toBeInTheDocument();
    expect(screen.getByText("Helios")).toHaveClass("sr-only");
    expect(screen.getByTestId("l").parentElement).toHaveAttribute("aria-hidden", "true");
  });
  it("timeline is an ordered list with time elements", () => {
    render(<GlassTimeline events={[{ id: "1", title: "Pushed", time: "Today", datetime: "2026-11-29" }, { id: "2", title: "Published", time: "Yesterday" }]} />);
    const list = screen.getByRole("list", { name: "Activity" });
    expect(list.tagName).toBe("OL");
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("Today")).toHaveAttribute("datetime", "2026-11-29");
  });
  it("profile card shows stats and toggles follow", () => {
    const fn = vi.fn();
    render(<GlassProfileCard name="Bandi Maya" bio="Builds GOAT UI" stats={[{ label: "Components", value: "86" }]} onFollowingChange={fn} />);
    expect(screen.getByText("BM")).toBeInTheDocument();
    expect(screen.getByText("86")).toBeInTheDocument();
    const btn = screen.getByRole("button", { name: "Follow" });
    fireEvent.click(btn);
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Following" })).toHaveAttribute("aria-pressed", "true");
  });
});
