import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import * as React from "react";
import {
  GlassTextField, GlassSelectField, GlassChoiceGroup, GlassSwitch, GlassBreadcrumb, GlassPagination, GlassMiniCalendar,
  GlassTable, GlassStatusPill, GlassListRows, GlassCodeBlock, GlassSearchResults, GlassEmptyState, GlassToast, GlassToastStack,
  GlassConsentBanner, GlassSearchHero, GlassKanbanColumn, GlassTagInput, GlassAvatarGroup,
} from "../src";

beforeEach(() => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} unobserve() {} });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null as never);
});

describe("form glass", () => {
  it("text field links label, hint and error", () => {
    const { rerender } = render(<GlassTextField label="Email" hint="Work address" />);
    const input = screen.getByLabelText("Email");
    expect(input).not.toHaveAttribute("aria-invalid");
    expect(screen.getByText("Work address")).toBeInTheDocument();
    rerender(<GlassTextField label="Email" error="Enter a valid email" />);
    expect(screen.getByLabelText("Email")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a valid email");
  });
  it("select field changes value", () => {
    const fn = vi.fn();
    render(<GlassSelectField label="Plan" defaultValue="free" onChange={fn} options={[{ value: "free", label: "Free" }, { value: "pro", label: "Pro" }]} />);
    fireEvent.change(screen.getByLabelText("Plan"), { target: { value: "pro" } });
    expect(fn).toHaveBeenCalled();
    expect(screen.getByLabelText("Plan")).toHaveValue("pro");
  });
  it("choice group checkbox toggles multiple", () => {
    const fn = vi.fn();
    render(<GlassChoiceGroup legend="Effects" defaultValue={["blur"]} onValueChange={fn} options={[{ value: "blur", label: "Blur" }, { value: "noise", label: "Noise" }]} />);
    fireEvent.click(screen.getByLabelText("Noise"));
    expect(fn).toHaveBeenLastCalledWith(["blur", "noise"]);
    fireEvent.click(screen.getByLabelText("Blur"));
    expect(fn).toHaveBeenLastCalledWith(["noise"]);
  });
  it("choice group radio selects one", () => {
    const fn = vi.fn();
    render(<GlassChoiceGroup type="radio" legend="Intensity" defaultValue="low" onValueChange={fn} options={[{ value: "low", label: "Low" }, { value: "high", label: "High" }]} />);
    fireEvent.click(screen.getByLabelText("High"));
    expect(fn).toHaveBeenLastCalledWith("high");
    expect(screen.getByLabelText("High")).toBeChecked();
    expect(screen.getByLabelText("Low")).not.toBeChecked();
    expect(screen.getByRole("group", { name: "Intensity" })).toBeInTheDocument();
  });
  it("switch toggles and reports", () => {
    const fn = vi.fn();
    render(<GlassSwitch label="Live preview" onCheckedChange={fn} />);
    const sw = screen.getByRole("switch", { name: "Live preview" });
    expect(sw).toHaveAttribute("aria-checked", "false");
    fireEvent.click(sw);
    expect(fn).toHaveBeenCalledWith(true);
    expect(sw).toHaveAttribute("aria-checked", "true");
  });
});

describe("navigation glass", () => {
  it("breadcrumb marks the current page", () => {
    render(<GlassBreadcrumb items={[{ label: "Home", href: "/" }, { label: "Docs", href: "/docs" }, { label: "Glass" }]} />);
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
    expect(screen.getByText("Glass")).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Docs" })).toHaveAttribute("href", "/docs");
  });
  it("pagination moves and disables at the edges", () => {
    const fn = vi.fn();
    render(<GlassPagination total={3} onPageChange={fn} />);
    const prev = screen.getByRole("button", { name: "Previous page" });
    expect(prev).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(fn).toHaveBeenLastCalledWith(2);
    expect(screen.getByRole("button", { name: "Page 2" })).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: "Page 3" }));
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();
  });
  it("mini calendar renders a month, selects and changes month", () => {
    const fn = vi.fn();
    render(<GlassMiniCalendar today={new Date(2026, 10, 28)} defaultMonth={new Date(2026, 10, 1)} onValueChange={fn} />);
    expect(screen.getByText("November 2026")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { pressed: false }).length).toBeGreaterThanOrEqual(30);
    expect(screen.getByRole("button", { name: /November 28, 2026 \(today\)/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /November 14, 2026/ }));
    expect(fn.mock.calls[0][0].getDate()).toBe(14);
    expect(screen.getByRole("button", { name: /November 14, 2026/ })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Next month" }));
    expect(screen.getByText("December 2026")).toBeInTheDocument();
  });
  it("mini calendar offsets the first day by week start", () => {
    // Nov 1 2026 is a Sunday: Monday-first leaves 6 blanks, Sunday-first leaves 0.
    const { container, rerender } = render(<GlassMiniCalendar today={new Date(2026, 10, 28)} defaultMonth={new Date(2026, 10, 1)} />);
    expect(container.querySelectorAll("[role=group] > span")).toHaveLength(6);
    rerender(<GlassMiniCalendar weekStartsOn={0} today={new Date(2026, 10, 28)} defaultMonth={new Date(2026, 10, 1)} />);
    expect(container.querySelectorAll("[role=group] > span")).toHaveLength(0);
  });
});

describe("data glass", () => {
  it("table renders headers, row headers and custom cells", () => {
    render(
      <GlassTable
        caption="Components"
        columns={[{ key: "name", header: "Component" }, { key: "status", header: "Status", render: (r) => <GlassStatusPill tone="live">{String(r.status)}</GlassStatusPill> }, { key: "size", header: "Size", align: "right" }]}
        rows={[{ name: "glass-modal", status: "live", size: "6 KB" }]}
      />
    );
    expect(screen.getByRole("columnheader", { name: "Status" })).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: "glass-modal" })).toBeInTheDocument();
    expect(screen.getByText("live")).toBeInTheDocument();
    expect(screen.getByText("6 KB")).toHaveClass("text-right");
  });
  it("list rows report switch changes", () => {
    const fn = vi.fn();
    render(<GlassListRows rows={[{ id: "a", title: "Public profile", description: "Anyone", checked: true }, { id: "b", title: "Analytics", checked: false }]} onRowChange={fn} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    fireEvent.click(screen.getByRole("switch", { name: "Analytics" }));
    expect(fn).toHaveBeenCalledWith("b", true);
  });
  it("code block copies to the clipboard", async () => {
    const write = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText: write } });
    const done = vi.fn();
    render(<GlassCodeBlock code="const a = 1;" filename="a.ts" onCopied={done} />);
    expect(screen.getByText("a.ts")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(write).toHaveBeenCalledWith("const a = 1;");
    expect(await screen.findByRole("button", { name: "Copied" })).toBeInTheDocument();
    expect(done).toHaveBeenCalledWith("const a = 1;");
  });
  it("search results: arrows move the active option, Enter selects", () => {
    const sel = vi.fn();
    const act = vi.fn();
    render(<GlassSearchResults query="gl" onSelect={sel} onActiveChange={act} items={[{ id: "a", title: "GlassModal" }, { id: "b", title: "GlassTooltip", meta: "x.tsx" }]} />);
    const list = screen.getByRole("listbox", { name: "Search results" });
    expect(screen.getByRole("option", { name: /GlassModal/ })).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(list, { key: "ArrowDown" });
    expect(act).toHaveBeenLastCalledWith("b");
    expect(screen.getByRole("option", { name: /GlassTooltip/ })).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(list, { key: "Enter" });
    expect(sel).toHaveBeenCalledWith("b");
    fireEvent.keyDown(list, { key: "ArrowDown" });
    expect(screen.getByRole("option", { name: /GlassModal/ })).toHaveAttribute("aria-selected", "true");
  });
  it("empty state fires its action", () => {
    const fn = vi.fn();
    render(<GlassEmptyState title="No matches" description="Try again" actionLabel="Clear filters" onAction={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(fn).toHaveBeenCalled();
  });
});

describe("message glass", () => {
  it("toast stack lists toasts and dismisses by id", () => {
    const fn = vi.fn();
    render(<GlassToastStack onDismiss={fn} toasts={[{ id: 1, title: "Copied" }, { id: 2, title: "Saved", description: "Draft" }]} />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-live", "polite");
    fireEvent.click(screen.getByRole("button", { name: "Dismiss Saved" }));
    expect(fn).toHaveBeenCalledWith(2);
  });
  it("single toast without onDismiss has no button", () => {
    render(<GlassToast title="Hi" />);
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("consent banner accepts or declines", () => {
    const yes = vi.fn(), no = vi.fn();
    render(<GlassConsentBanner title="Cookies" description="We use cookies" onAccept={yes} onDecline={no} />);
    expect(screen.getByRole("dialog", { name: "Cookies" })).toHaveAttribute("aria-modal", "false");
    fireEvent.click(screen.getByRole("button", { name: "Accept all" }));
    fireEvent.click(screen.getByRole("button", { name: "Essential only" }));
    expect(yes).toHaveBeenCalledTimes(1);
    expect(no).toHaveBeenCalledTimes(1);
  });
  it("search hero types, searches on Enter and clears", () => {
    const search = vi.fn();
    render(<GlassSearchHero shortcut="/" onSearch={search} />);
    const input = screen.getByRole("searchbox", { name: "Search" });
    expect(screen.getByText("/")).toBeInTheDocument();
    fireEvent.change(input, { target: { value: "glass" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(search).toHaveBeenCalledWith("glass");
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(input).toHaveValue("");
  });
});

describe("flow glass", () => {
  it("kanban column counts cards and toggles done", () => {
    const fn = vi.fn(), add = vi.fn();
    render(<GlassKanbanColumn title="In progress" onToggleDone={fn} onAddCard={add} cards={[{ id: "1", title: "Ship search", tag: "Feature" }, { id: "2", title: "Fix bug", done: true }]} />);
    expect(screen.getByLabelText("2 cards")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark done: Ship search" }));
    expect(fn).toHaveBeenCalledWith("1", true);
    expect(screen.getByRole("button", { name: "Mark not done: Fix bug" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByText("+ Add card"));
    expect(add).toHaveBeenCalled();
  });
  it("tag input adds on Enter, ignores duplicates, removes with Backspace and button", () => {
    const fn = vi.fn();
    render(<GlassTagInput label="Tags" defaultValue={["glass"]} onValueChange={fn} />);
    const input = screen.getByLabelText("Tags");
    fireEvent.change(input, { target: { value: "themes" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(fn).toHaveBeenLastCalledWith(["glass", "themes"]);
    fireEvent.change(input, { target: { value: "glass" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(fn).toHaveBeenCalledTimes(1);
    fireEvent.keyDown(input, { key: "Backspace" });
    expect(fn).toHaveBeenLastCalledWith(["glass"]);
    fireEvent.click(screen.getByRole("button", { name: "Remove tag glass" }));
    expect(fn).toHaveBeenLastCalledWith([]);
  });
  it("tag input respects max", () => {
    const fn = vi.fn();
    render(<GlassTagInput label="Tags" max={1} defaultValue={["a"]} onValueChange={fn} />);
    const input = screen.getByLabelText("Tags");
    fireEvent.change(input, { target: { value: "b" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(fn).not.toHaveBeenCalled();
  });
  it("avatar group collapses extras and names each person", () => {
    render(<GlassAvatarGroup max={2} people={[{ name: "Bandi Maya", online: true }, { name: "Asha K", online: false }, { name: "Ravi S" }, { name: "Nina T" }]} />);
    expect(screen.getByRole("group", { name: "Team members" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Bandi Maya (online)" })).toHaveTextContent("BM");
    expect(screen.getByRole("img", { name: "Asha K (offline)" })).toBeInTheDocument();
    expect(screen.getByLabelText("2 more")).toHaveTextContent("+2");
    expect(screen.queryByRole("img", { name: "Ravi S" })).toBeNull();
  });
});
