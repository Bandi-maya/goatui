import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ShiftRoster, ShiftSwapCard, AvailabilityPicker, TimeOffRing, TimesheetRow, ClockInWidget, formatElapsed, OvertimeBanner, CoverageHeatmap, PayrollSummary, OnboardingTaskRow, OrgChartNode, ReviewScoreCard } from "../src";

describe("ShiftRoster", () => {
  it("selects shifts, adds on empty cells and totals hours", async () => {
    const onShiftSelect = vi.fn(), onAddShift = vi.fn();
    render(<ShiftRoster people={[{ id: "a", name: "Ana" }]} days={["Mon", "Tue"]} shifts={[{ id: "s1", personId: "a", day: 0, start: "09:00", end: "17:30" }]} onShiftSelect={onShiftSelect} onAddShift={onAddShift} />);
    expect(screen.getByText("8.5 h")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Ana, Mon, 09:00 to 17:30/ }));
    expect(onShiftSelect).toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Add shift for Ana on Tue" }));
    expect(onAddShift).toHaveBeenCalledWith("a", 1);
  });
});

describe("ShiftSwapCard", () => {
  it("approves and shows the result in words", async () => {
    const onApprove = vi.fn();
    render(<ShiftSwapCard offered={{ who: "Ana", when: "Mon 9-5" }} requested={{ who: "Bo", when: "Tue 9-5" }} onApprove={onApprove} />);
    await userEvent.click(screen.getByRole("button", { name: "Approve swap" }));
    expect(onApprove).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Approved");
    expect(screen.queryByRole("button", { name: "Decline" })).toBeNull();
  });
});

describe("AvailabilityPicker", () => {
  it("toggles slots and whole days", async () => {
    const onChange = vi.fn();
    render(<AvailabilityPicker days={["Mon"]} slots={["AM", "PM"]} onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Mon AM" }));
    expect(onChange).toHaveBeenLastCalledWith({ Mon: ["AM"] });
    await userEvent.click(screen.getByRole("button", { name: "Select all Mon" }));
    expect(onChange).toHaveBeenLastCalledWith({ Mon: ["AM", "PM"] });
    await userEvent.click(screen.getByRole("button", { name: "Clear Mon" }));
    expect(screen.getByRole("button", { name: "Mon AM" })).toHaveAttribute("aria-pressed", "false");
  });
});

describe("TimeOffRing", () => {
  it("describes the balance", () => {
    render(<TimeOffRing total={20} used={5} pending={2} />);
    expect(screen.getByRole("img")).toHaveAccessibleName("Annual leave: 13 of 20 days left, 5 used, 2 pending");
  });
});

describe("TimesheetRow", () => {
  it("flags overtime and approves", async () => {
    const onApprove = vi.fn();
    render(<TimesheetRow name="Ana" period="Nov 17-23" days={[9, 9, 9, 9, 9]} onApprove={onApprove} />);
    expect(screen.getByText(/\+5 overtime/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Approve timesheet for Ana" }));
    expect(onApprove).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Approved");
  });
});

describe("ClockInWidget", () => {
  it("goes through in, break and out", async () => {
    const onStateChange = vi.fn();
    let t = 0;
    render(<ClockInWidget onStateChange={onStateChange} now={() => t} />);
    await userEvent.click(screen.getByRole("button", { name: "Clock in" }));
    expect(screen.getByRole("status")).toHaveTextContent("Working");
    t = 65000;
    await userEvent.click(screen.getByRole("button", { name: "Start break" }));
    expect(screen.getByRole("status")).toHaveTextContent("On break");
    expect(screen.getByLabelText("Worked 00:01:05")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Clock out" }));
    expect(onStateChange).toHaveBeenLastCalledWith("out");
  });
  it("formats elapsed time", () => { expect(formatElapsed(3725000)).toBe("01:02:05"); });
});

describe("OvertimeBanner", () => {
  it("is silent, warns, then alerts and dismisses", async () => {
    const { container, rerender } = render(<OvertimeBanner hours={20} limit={40} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<OvertimeBanner hours={38} limit={40} />);
    expect(screen.getByRole("status")).toHaveTextContent("Approaching overtime");
    rerender(<OvertimeBanner hours={43} limit={40} />);
    expect(screen.getByRole("alert")).toHaveTextContent("3 h over");
    await userEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(screen.queryByRole("alert")).toBeNull();
  });
});

describe("CoverageHeatmap", () => {
  it("labels cells in words and reports selection", async () => {
    const onCellSelect = vi.fn();
    render(<CoverageHeatmap rows={["9am"]} columns={["Mon", "Tue"]} cells={[[{ staffed: 1, required: 3 }, { staffed: 3, required: 3 }]]} onCellSelect={onCellSelect} />);
    expect(screen.getByRole("button", { name: "9am, Mon: 1 of 3 staffed, short" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: /Tue.*covered/ }));
    expect(onCellSelect).toHaveBeenCalledWith(0, 1, { staffed: 3, required: 3 });
  });
});

describe("PayrollSummary", () => {
  it("computes net and confirms before approving", async () => {
    const onApprove = vi.fn();
    render(<PayrollSummary period="Nov 1-15" headcount={12} earnings={[{ label: "Wages", amount: 1000 }]} deductions={[{ label: "Tax", amount: 250 }]} onApprove={onApprove} />);
    expect(screen.getByText("$750.00")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Approve payroll" }));
    expect(onApprove).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Confirm" }));
    expect(onApprove).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Payroll approved.");
  });
});

describe("OnboardingTaskRow", () => {
  it("checks and shows Done", async () => {
    const onCheckedChange = vi.fn();
    render(<OnboardingTaskRow title="Sign contract" overdue onCheckedChange={onCheckedChange} />);
    expect(screen.getByText("Overdue")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("Done")).toBeInTheDocument();
  });
});

describe("OrgChartNode", () => {
  it("collapses and expands its branch", async () => {
    render(<ul role="tree"><OrgChartNode name="Cy Lee" title="CTO"><OrgChartNode name="Di Ray" title="Engineer" /></OrgChartNode></ul>);
    expect(screen.getByText("Di Ray")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Collapse Cy Lee's team" }));
    expect(screen.queryByText("Di Ray")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Expand Cy Lee's team" }));
    expect(screen.getByText("Di Ray")).toBeInTheDocument();
  });
});

describe("ReviewScoreCard", () => {
  it("averages, names the band and acknowledges", async () => {
    const onAcknowledge = vi.fn();
    render(<ReviewScoreCard person="Ana" cycle="H2" competencies={[{ id: "a", label: "Craft", score: 5 }, { id: "b", label: "Teamwork", score: 4 }]} onAcknowledge={onAcknowledge} />);
    expect(screen.getByText("4.5")).toBeInTheDocument();
    expect(screen.getByText("Exceeds")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Acknowledge review" }));
    expect(onAcknowledge).toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent("Acknowledged.");
  });
});
