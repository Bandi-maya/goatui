import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MolarArrivalRow } from "../src/components/molar-arrival-row";
import { MolarChairRow } from "../src/components/molar-chair-row";
import { MolarSlotRow } from "../src/components/molar-slot-row";
import { MolarRecallRow } from "../src/components/molar-recall-row";
import { MolarFormRow } from "../src/components/molar-form-row";
import { MolarConsentRow } from "../src/components/molar-consent-row";
import { MolarChartRow } from "../src/components/molar-chart-row";
import { MolarEstimateRow } from "../src/components/molar-estimate-row";
import { MolarCoverRow } from "../src/components/molar-cover-row";
import { MolarClaimRow } from "../src/components/molar-claim-row";
import { MolarPlanRow } from "../src/components/molar-plan-row";
import { MolarTrayRow } from "../src/components/molar-tray-row";

const st = () => screen.getByRole("status").textContent;

describe("Molar family", () => {
  it("MolarArrivalRow shows state and calls handler", () => {
    const f = vi.fn();
    const { rerender } = render(<MolarArrivalRow patient="Priya" time="09:00" state="booked" onArrive={f} />);
    expect(st()).toBe("Booked");
    fireEvent.click(screen.getByText("Mark arrived"));
    expect(f).toHaveBeenCalled();
    rerender(<MolarArrivalRow patient="Priya" time="09:00" state="arrived" arrivedAt="08:55" />);
    expect(st()).toBe("Arrived 08:55");
    rerender(<MolarArrivalRow patient="Priya" time="09:00" state="seated" seatedAt="09:05" />);
    expect(st()).toBe("In the chair at 09:05");
  });
  it("MolarChairRow counts free chairs", () => {
    render(<MolarChairRow chairs={[{ id: "a", name: "Chair 1", state: "busy", until: "09:40" }, { id: "b", name: "Chair 2", state: "free" }, { id: "c", name: "Chair 3", state: "cleaning" }]} />);
    expect(st()).toBe("1 of 3 chairs free");
    expect(screen.getByText("In use, until 09:40")).toBeTruthy();
  });
  it("MolarSlotRow disables taken slots", () => {
    const f = vi.fn();
    render(<MolarSlotRow defaultSelected="a" onSelectedChange={f} slots={[{ id: "a", time: "Thu 09:30", with: "Dr Lowe", minutes: 30, open: true }, { id: "b", time: "Thu 10:00", with: "Dr Lowe", minutes: 30, open: false }, { id: "c", time: "Fri 14:15", with: "Hana", minutes: 45, open: true }]} />);
    expect(st()).toBe("Thu 09:30, with Dr Lowe");
    expect((screen.getAllByRole("radio")[1] as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getAllByRole("radio")[2]);
    expect(f).toHaveBeenCalledWith("c");
  });
  it("MolarRecallRow words due and overdue", () => {
    const { rerender } = render(<MolarRecallRow visit="Check-up" lastVisit="3 Apr" dueOn="3 Oct" daysLeft={20} />);
    expect(st()).toBe("Due in 20 days");
    rerender(<MolarRecallRow visit="Check-up" lastVisit="3 Apr" dueOn="3 Oct" daysLeft={-1} />);
    expect(st()).toBe("1 day overdue");
    rerender(<MolarRecallRow visit="Check-up" lastVisit="3 Apr" dueOn="3 Oct" daysLeft={0} />);
    expect(st()).toBe("Due today");
  });
  it("MolarFormRow counts forms", () => {
    render(<MolarFormRow forms={[{ id: "a", name: "History", done: true }, { id: "b", name: "Card", done: false }]} />);
    expect(st()).toBe("1 of 2 forms done");
    expect(screen.getByText("To do")).toBeTruthy();
  });
  it("MolarConsentRow counts signed", () => {
    render(<MolarConsentRow consents={[{ id: "a", label: "X-rays", state: "signed", on: "2 Oct" }, { id: "b", label: "Photos", state: "pending" }]} />);
    expect(st()).toBe("1 of 2 consents signed");
    expect(screen.getByText("Waiting for signature")).toBeTruthy();
  });
  it("MolarChartRow marks teeth", () => {
    render(<MolarChartRow teeth={[{ n: 3, mark: "filled" }, { n: 17, mark: "missing" }]} />);
    expect(st()).toBe("2 of 32 teeth marked");
    expect(screen.getAllByText(", filled").length).toBe(1);
  });
  it("MolarEstimateRow works totals", () => {
    render(<MolarEstimateRow lines={[{ id: "a", label: "Filling", price: 180, covered: true }, { id: "b", label: "Whitening", price: 320, covered: false }]} />);
    expect(st()).toBe("Total $500.00, covered $180.00, you pay $320.00");
  });
  it("MolarCoverRow shows used and left", () => {
    const { rerender } = render(<MolarCoverRow limit={1000} used={400} />);
    expect(st()).toBe("$400.00 of $1000.00 used, $600.00 left");
    rerender(<MolarCoverRow limit={1000} used={1200} />);
    expect(st()).toBe("$1200.00 of $1000.00 used, $0.00 left");
  });
  it("MolarClaimRow names the current step", () => {
    render(<MolarClaimRow steps={["Sent", "Received", "Assessed", "Paid"]} stepIndex={2} amount={275} />);
    expect(st()).toBe("Claim at Assessed, step 3 of 4");
  });
  it("MolarPlanRow works the instalment", () => {
    const { rerender } = render(<MolarPlanRow total={300} instalments={6} paid={2} nextOn="4 Nov" />);
    expect(st()).toBe("2 of 6 instalments paid, $50.00 each, next 4 Nov");
    rerender(<MolarPlanRow total={300} instalments={6} paid={6} />);
    expect(st()).toBe("All 6 instalments paid");
  });
  it("MolarTrayRow counts ready trays", () => {
    render(<MolarTrayRow trays={[{ id: "a", name: "Exam 4", stage: "ready" }, { id: "b", name: "Surgery 2", stage: "washing" }]} />);
    expect(st()).toBe("1 of 2 trays ready");
  });
});
