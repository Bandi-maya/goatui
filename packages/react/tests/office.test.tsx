import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DeskZoneTile } from "../src/components/desk-zone-tile";
import { RoomAvailabilityStrip } from "../src/components/room-availability-strip";
import { VisitorCheckInRow } from "../src/components/visitor-check-in-row";
import { LockerAssignTile } from "../src/components/locker-assign-tile";
import { OfficeOccupancyMeter } from "../src/components/office-occupancy-meter";
import { CommuteWeekRow } from "../src/components/commute-week-row";
import { ParkingRequestRow } from "../src/components/parking-request-row";
import { EquipmentCheckoutRow } from "../src/components/equipment-checkout-row";
import { TeamZoneChips } from "../src/components/team-zone-chips";
import { DayPassCard } from "../src/components/day-pass-card";
import { WifiPrinterStatusRow } from "../src/components/wifi-printer-status-row";
import { FacilityIssueRow } from "../src/components/facility-issue-row";

describe("office family", () => {
  it("DeskZoneTile shows free desks, states and swaps to waitlist when full", () => {
    const book = vi.fn();
    const { rerender } = render(<DeskZoneTile zone="Quiet zone" total={10} free={2} onBook={book} />);
    expect(screen.getByText("Filling up")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Book a desk" }));
    expect(book).toHaveBeenCalled();
    rerender(<DeskZoneTile zone="Quiet zone" total={10} free={0} onBook={book} />);
    expect(screen.getByText("Full")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Join waitlist" })).toBeTruthy();
  });
  it("RoomAvailabilityStrip says when the room is free or busy", () => {
    const { rerender } = render(<RoomAvailabilityStrip room="Oak" busy={[[9, 10.5], [14, 15]]} now={11} />);
    expect(screen.getByText("Free now until 14:00.")).toBeTruthy();
    rerender(<RoomAvailabilityStrip room="Oak" busy={[[9, 10.5], [14, 15]]} now={9.5} />);
    expect(screen.getByText("Busy until 10:30.")).toBeTruthy();
    rerender(<RoomAvailabilityStrip room="Oak" busy={[[9, 10]]} now={16} />);
    expect(screen.getByText("Free for the rest of the day.")).toBeTruthy();
  });
  it("VisitorCheckInRow offers the button that fits the state", () => {
    const inn = vi.fn(), out = vi.fn();
    const { rerender } = render(<ul><VisitorCheckInRow visitor="Asha" host="Ravi" time="10:30" state="expected" onCheckIn={inn} onCheckOut={out} /></ul>);
    fireEvent.click(screen.getByRole("button", { name: "Check in Asha" }));
    expect(inn).toHaveBeenCalled();
    rerender(<ul><VisitorCheckInRow visitor="Asha" host="Ravi" time="10:30" state="arrived" onCheckIn={inn} onCheckOut={out} /></ul>);
    expect(screen.getByText("In the building")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Check out Asha" }));
    expect(out).toHaveBeenCalled();
  });
  it("LockerAssignTile assigns when free and releases when held", () => {
    const a = vi.fn(), r = vi.fn();
    const { rerender } = render(<LockerAssignTile number="14" onAssign={a} onRelease={r} />);
    expect(screen.getByText("Free")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Assign to me" }));
    expect(a).toHaveBeenCalled();
    rerender(<LockerAssignTile number="14" assignedTo="Maya" until="31 Dec" onAssign={a} onRelease={r} />);
    expect(screen.getByText("Maya, until 31 Dec")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Release" }));
    expect(r).toHaveBeenCalled();
  });
  it("OfficeOccupancyMeter words the level", () => {
    const { rerender } = render(<OfficeOccupancyMeter present={20} capacity={100} />);
    expect(screen.getByLabelText("20 percent full, Quiet")).toBeTruthy();
    rerender(<OfficeOccupancyMeter present={70} capacity={100} />);
    expect(screen.getByLabelText("70 percent full, Busy")).toBeTruthy();
    rerender(<OfficeOccupancyMeter present={100} capacity={100} />);
    expect(screen.getByLabelText("100 percent full, Full")).toBeTruthy();
  });
  it("CommuteWeekRow cycles a day and counts office days", () => {
    const ch = vi.fn();
    render(<CommuteWeekRow defaultPlan={["home", "home", "home", "home", "home"]} leaveBy="08:15" onPlanChange={ch} />);
    expect(screen.getByText("0 office days")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /^Tue: Home/ }));
    expect(ch).toHaveBeenCalledWith(["home", "off", "home", "home", "home"]);
    fireEvent.click(screen.getByRole("button", { name: /^Mon: Home/ }));
    fireEvent.click(screen.getByRole("button", { name: /^Mon: Off/ }));
    expect(screen.getByText("1 office day, leave by 08:15")).toBeTruthy();
  });
  it("ParkingRequestRow words each state and cancels", () => {
    const c = vi.fn();
    const { rerender } = render(<ul><ParkingRequestRow date="Tue 3 Dec" plate="KA01 AB 1234" state="waitlist" position={3} onCancel={c} /></ul>);
    expect(screen.getByText("Waitlist, number 3")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Cancel parking for Tue 3 Dec" }));
    expect(c).toHaveBeenCalled();
    rerender(<ul><ParkingRequestRow date="Tue 3 Dec" plate="KA01 AB 1234" state="approved" spot="B12" /></ul>);
    expect(screen.getByText("Approved, spot B12")).toBeTruthy();
  });
  it("EquipmentCheckoutRow shows available, out and overdue", () => {
    const co = vi.fn(), ret = vi.fn();
    const { rerender } = render(<ul><EquipmentCheckoutRow item="Projector" onCheckOut={co} onReturn={ret} /></ul>);
    expect(screen.getByText("Available")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Check out Projector" }));
    expect(co).toHaveBeenCalled();
    rerender(<ul><EquipmentCheckoutRow item="Projector" heldBy="Ravi" dueOn="Fri" overdue onCheckOut={co} onReturn={ret} /></ul>);
    expect(screen.getByText(/Overdue, Ravi, due Fri/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Return Projector" }));
    expect(ret).toHaveBeenCalled();
  });
  it("TeamZoneChips picks one zone and words empty teams", () => {
    const ch = vi.fn();
    render(<TeamZoneChips onValueChange={ch} zones={[{ id: "a", team: "Design", zone: "North", inToday: 4 }, { id: "b", team: "Legal", zone: "East", inToday: 0 }]} />);
    expect(screen.getByText("East, Nobody in")).toBeTruthy();
    fireEvent.click(screen.getByLabelText(/Design/));
    expect(ch).toHaveBeenCalledWith("a");
  });
  it("DayPassCard shows the code, state and check in only when valid", () => {
    const use = vi.fn();
    const { rerender } = render(<DayPassCard site="Hub" date="Mon" code="4821" state="valid" includes={["Desk", "Coffee"]} onUse={use} />);
    expect(screen.getByText("Valid today")).toBeTruthy();
    expect(screen.getByText("Includes Desk, Coffee.")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Check in with pass" }));
    expect(use).toHaveBeenCalled();
    rerender(<DayPassCard site="Hub" date="Mon" code="4821" state="used" onUse={use} />);
    expect(screen.getByText("Used")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("WifiPrinterStatusRow words each service state", () => {
    render(<WifiPrinterStatusRow services={[{ id: "w", name: "Wi-Fi", state: "online", detail: "220 Mbps" }, { id: "p", name: "Printer 2F", state: "offline" }, { id: "s", name: "VPN", state: "slow" }]} />);
    expect(screen.getByText("Online")).toBeTruthy();
    expect(screen.getByText("Offline")).toBeTruthy();
    expect(screen.getByText("Slow")).toBeTruthy();
  });
  it("FacilityIssueRow marks the stage and counts me too", () => {
    const mt = vi.fn();
    render(<ul><FacilityIssueRow title="Broken blind" place="Floor 2" stage="in-progress" alsoReported={3} onMeToo={mt} /></ul>);
    expect(screen.getByText("In progress now")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Me too, 3 also reported/ }));
    expect(mt).toHaveBeenCalled();
  });
});
