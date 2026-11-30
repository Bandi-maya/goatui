import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { MetricPickerChips, DateCompareToggle, ReportSectionCard, SavedReportRow, ScheduledReportCard, FunnelDropoffRow, RetentionCellGrid, GoalProgressTile, TimelineAnnotationMarker, SegmentRuleRow, ExportFormatMenu, ShareReportLinkCard } from "../src";

describe("MetricPickerChips", () => {
  const options = [{ id: "a", label: "A" }, { id: "b", label: "B" }, { id: "c", label: "C" }];
  it("toggles and caps selection", () => {
    const f = vi.fn();
    const { rerender } = render(<MetricPickerChips options={options} value={["a"]} onValueChange={f} max={2} />);
    fireEvent.click(screen.getByRole("button", { name: "B" }));
    expect(f).toHaveBeenLastCalledWith(["a", "b"]);
    fireEvent.click(screen.getByRole("button", { name: "A" }));
    expect(f).toHaveBeenLastCalledWith([]);
    rerender(<MetricPickerChips options={options} value={["a", "b"]} onValueChange={f} max={2} />);
    expect(screen.getByRole("button", { name: "C" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "A" })).not.toBeDisabled();
    expect(screen.getByText("2/2")).toBeInTheDocument();
  });
});

describe("DateCompareToggle", () => {
  it("shows the compare range only when comparing", () => {
    const f = vi.fn();
    const { rerender } = render(<DateCompareToggle range="Nov" compareRange="Oct" value="none" onValueChange={f} />);
    expect(screen.queryByText("vs Oct")).toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: "Previous year" }));
    expect(f).toHaveBeenCalledWith("previous-year");
    rerender(<DateCompareToggle range="Nov" compareRange="Oct" value="previous-period" onValueChange={f} />);
    expect(screen.getByText("vs Oct")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Previous period" })).toBeChecked();
  });
});

describe("ReportSectionCard", () => {
  it("passes handle props and fires move and remove", () => {
    const up = vi.fn(), down = vi.fn(), rm = vi.fn(), md = vi.fn();
    render(<ReportSectionCard title="Traffic" handleProps={{ onMouseDown: md }} onMoveUp={up} onMoveDown={down} onRemove={rm}><p>body</p></ReportSectionCard>);
    fireEvent.mouseDown(screen.getByRole("button", { name: "Drag Traffic" }));
    fireEvent.click(screen.getByRole("button", { name: "Move Traffic up" }));
    fireEvent.click(screen.getByRole("button", { name: "Move Traffic down" }));
    fireEvent.click(screen.getByRole("button", { name: "Remove Traffic" }));
    expect([md, up, down, rm].every((m) => m.mock.calls.length === 1)).toBe(true);
    expect(screen.getByText("body")).toBeInTheDocument();
  });
  it("hides the handle when not draggable", () => {
    render(<ReportSectionCard title="T" draggable={false} />);
    expect(screen.queryByRole("button", { name: "Drag T" })).toBeNull();
  });
});

describe("SavedReportRow", () => {
  it("reflects and toggles the star", () => {
    const f = vi.fn();
    render(<SavedReportRow title="R" owner="M" updated="now" starred shared onToggleStar={f} />);
    const b = screen.getByRole("button", { name: "Unstar R" });
    expect(b).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(b);
    expect(f).toHaveBeenCalled();
    expect(screen.getByText("Shared")).toBeInTheDocument();
  });
});

describe("ScheduledReportCard", () => {
  it("toggles the switch and summarizes recipients", () => {
    const f = vi.fn();
    render(<ScheduledReportCard title="W" cadence="Mon" format="PDF" recipients={["a@x", "b@x", "c@x"]} enabled onEnabledChange={f} />);
    expect(screen.getByText("To a@x, b@x +1")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: "W enabled" }));
    expect(f).toHaveBeenCalledWith(false);
  });
});

describe("FunnelDropoffRow", () => {
  it("computes share and drop-off", () => {
    const { rerender } = render(<FunnelDropoffRow step="Cart" count={250} previous={1000} total={1000} />);
    expect(screen.getByText("25.0%", { exact: false })).toBeInTheDocument();
    expect(screen.getByText("-75.0% from previous")).toBeInTheDocument();
    rerender(<FunnelDropoffRow step="Cart" count={1000} previous={1000} total={1000} />);
    expect(screen.getByText("No drop-off")).toBeInTheDocument();
    rerender(<FunnelDropoffRow step="Top" count={1000} total={1000} />);
    expect(screen.queryByText(/previous|drop-off/)).toBeNull();
  });
});

describe("RetentionCellGrid", () => {
  it("selects reached cells and marks unreached ones", () => {
    const f = vi.fn();
    render(<RetentionCellGrid periods={["W0", "W1"]} onSelectCell={f} selected="a:0" rows={[{ id: "a", label: "Oct", size: 10, values: [100, null] }]} />);
    expect(screen.getByRole("button", { name: "Oct, W0: 100%" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByLabelText("Oct, W1: not reached")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Oct, W0: 100%" }));
    expect(f).toHaveBeenCalledWith("a", 0, 100);
  });
});

describe("GoalProgressTile", () => {
  it("judges pace and goal met", () => {
    const { rerender } = render(<GoalProgressTile title="G" current={20} target={100} daysLeft={10} daysTotal={30} />);
    expect(screen.getByText("Behind")).toBeInTheDocument();
    expect(screen.getByText(/80 to go/)).toBeInTheDocument();
    rerender(<GoalProgressTile title="G" current={80} target={100} daysLeft={10} daysTotal={30} />);
    expect(screen.getByText("On track")).toBeInTheDocument();
    rerender(<GoalProgressTile title="G" current={120} target={100} />);
    expect(screen.getByText("Goal met")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
  });
});

describe("TimelineAnnotationMarker", () => {
  it("opens, shows the bubble and closes on Escape", () => {
    const f = vi.fn();
    const { rerender } = render(<TimelineAnnotationMarker text="Pricing" date="Nov 12" kind="release" onOpenChange={f} />);
    fireEvent.click(screen.getByRole("button"));
    expect(f).toHaveBeenCalledWith(true);
    rerender(<TimelineAnnotationMarker text="Pricing" date="Nov 12" kind="release" open onOpenChange={f} />);
    expect(screen.getByRole("tooltip")).toHaveTextContent("Pricing");
    fireEvent.keyDown(screen.getByRole("button"), { key: "Escape" });
    expect(f).toHaveBeenLastCalledWith(false);
  });
});

describe("SegmentRuleRow", () => {
  it("edits each part of the rule", () => {
    const f = vi.fn(), rm = vi.fn();
    const rule = { field: "country", operator: "is", value: "IN" };
    render(<SegmentRuleRow joiner="And" rule={rule} onRuleChange={f} onRemove={rm} fields={[{ id: "country", label: "Country" }, { id: "plan", label: "Plan" }]} operators={[{ id: "is", label: "is" }, { id: "not", label: "is not" }]} />);
    expect(screen.getByText("And")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Field"), { target: { value: "plan" } });
    expect(f).toHaveBeenLastCalledWith({ ...rule, field: "plan" });
    fireEvent.change(screen.getByLabelText("Operator"), { target: { value: "not" } });
    expect(f).toHaveBeenLastCalledWith({ ...rule, operator: "not" });
    fireEvent.change(screen.getByLabelText("Value"), { target: { value: "US" } });
    expect(f).toHaveBeenLastCalledWith({ ...rule, value: "US" });
    fireEvent.click(screen.getByRole("button", { name: "Remove rule" }));
    expect(rm).toHaveBeenCalled();
  });
});

describe("ExportFormatMenu", () => {
  it("opens, exports and closes", () => {
    const f = vi.fn();
    render(<ExportFormatMenu formats={[{ id: "csv", label: "CSV" }, { id: "pdf", label: "PDF" }]} onExport={f} />);
    expect(screen.queryByRole("menu")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Export/ }));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("menuitem", { name: "PDF" }));
    expect(f).toHaveBeenCalledWith("pdf");
    expect(screen.queryByRole("menu")).toBeNull();
  });
  it("closes on Escape and moves focus with arrows", () => {
    render(<ExportFormatMenu formats={[{ id: "csv", label: "CSV" }, { id: "pdf", label: "PDF" }]} onExport={() => {}} />);
    fireEvent.click(screen.getByRole("button", { name: /Export/ }));
    const items = screen.getAllByRole("menuitem");
    expect(items[0]).toHaveFocus();
    fireEvent.keyDown(items[0], { key: "ArrowDown" });
    expect(items[1]).toHaveFocus();
    fireEvent.keyDown(items[1], { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
  });
});

describe("ShareReportLinkCard", () => {
  it("disables the link when invited only and shows Copied", async () => {
    vi.useFakeTimers();
    const copy = vi.fn();
    const { rerender } = render(<ShareReportLinkCard url="https://x/r" access="restricted" onAccessChange={() => {}} onCopy={copy} />);
    expect(screen.getByRole("button", { name: "Copy" })).toBeDisabled();
    expect(screen.getByText("Only invited people can open this report.")).toBeInTheDocument();
    rerender(<ShareReportLinkCard url="https://x/r" access="anyone" onAccessChange={() => {}} onCopy={copy} expires="Expires Dec 31" />);
    await act(async () => { fireEvent.click(screen.getByRole("button", { name: "Copy" })); });
    expect(copy).toHaveBeenCalledWith("https://x/r");
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(1700); });
    expect(screen.getByRole("button", { name: "Copy" })).toBeInTheDocument();
    vi.useRealTimers();
  });
  it("changes access", () => {
    const f = vi.fn();
    render(<ShareReportLinkCard url="u" access="workspace" onAccessChange={f} />);
    fireEvent.click(screen.getByRole("radio", { name: "Anyone with link" }));
    expect(f).toHaveBeenCalledWith("anyone");
  });
});
