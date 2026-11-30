import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ShiftSignUpRow, RoleBriefingNoteRow, CheckInQrStatusTile, HoursLoggedTile, SupervisorContactRow, ShiftSwapRequestRow, TrainingCertificateExpiryRow, TeamRosterChipRow, EquipmentCheckoutRowHx as EquipmentCheckoutRow, ShiftReminderPreferenceRow, EventHeadcountTile, ThankYouHoursBadgeRow } from "../src";

describe("ShiftSignUpRow", () => {
  it("writes spots, full and signed up, and signs up", () => {
    const f = vi.fn();
    const { rerender } = render(<ShiftSignUpRow role="Registration" time="Sat 9 am to 1 pm" spotsLeft={2} signedUp={false} onSignUp={f} />);
    expect(screen.getByText("2 spots left")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Sign up for Registration" }));
    expect(f).toHaveBeenCalled();
    rerender(<ShiftSignUpRow role="Registration" time="x" spotsLeft={1} signedUp={false} />);
    expect(screen.getByText("1 spot left")).toBeInTheDocument();
    rerender(<ShiftSignUpRow role="Registration" time="x" spotsLeft={0} signedUp={false} onSignUp={f} />);
    expect(screen.getByText("Full")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<ShiftSignUpRow role="Registration" time="x" spotsLeft={0} signedUp onSignUp={f} />);
    expect(screen.getByText("Signed up")).toBeInTheDocument();
  });
});
describe("RoleBriefingNoteRow", () => {
  it("shows role, note and update", () => {
    render(<RoleBriefingNoteRow role="Registration" note="Greet everyone and hand out lanyards." updated="Edited by Priya" />);
    expect(screen.getByText("Registration")).toBeInTheDocument();
    expect(screen.getByText("Greet everyone and hand out lanyards.")).toBeInTheDocument();
    expect(screen.getByText("Edited by Priya")).toBeInTheDocument();
  });
});
describe("CheckInQrStatusTile", () => {
  it("writes each status", () => {
    const { rerender } = render(<CheckInQrStatusTile status="waiting" />);
    expect(screen.getByText("Waiting for scan")).toBeInTheDocument();
    rerender(<CheckInQrStatusTile status="scanned" scannedAt="8:52 am" />);
    expect(screen.getByText("Checked in")).toBeInTheDocument();
    expect(screen.getByText("Scanned at 8:52 am")).toBeInTheDocument();
    rerender(<CheckInQrStatusTile status="expired" />);
    expect(screen.getByText("QR expired")).toBeInTheDocument();
  });
});
describe("HoursLoggedTile", () => {
  it("shows hours and goal", () => {
    const { rerender } = render(<HoursLoggedTile hours={12} goal={20} />);
    expect(screen.getByText("12 hours")).toBeInTheDocument();
    expect(screen.getByText("Goal 20 hours")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "12");
    rerender(<HoursLoggedTile hours={1} />);
    expect(screen.getByText("1 hour")).toBeInTheDocument();
    expect(screen.queryByRole("progressbar")).toBeNull();
    rerender(<HoursLoggedTile hours={25} goal={20} />);
    expect(screen.getByText("Goal reached")).toBeInTheDocument();
  });
});
describe("SupervisorContactRow", () => {
  it("links the phone number", () => {
    render(<SupervisorContactRow name="Dana Ortiz" role="Shift lead" phone="(555) 010-0142" />);
    expect(screen.getByRole("link", { name: "Call Dana Ortiz" })).toHaveAttribute("href", "tel:5550100142");
    expect(screen.getByText("Shift lead")).toBeInTheDocument();
  });
});
describe("ShiftSwapRequestRow", () => {
  it("accepts and declines while pending", () => {
    const a = vi.fn(); const d = vi.fn();
    const { rerender } = render(<ShiftSwapRequestRow from="Sam" shift="Sat 9 am, Registration" status="pending" onAccept={a} onDecline={d} />);
    fireEvent.click(screen.getByRole("button", { name: "Accept swap from Sam" }));
    fireEvent.click(screen.getByRole("button", { name: "Decline swap from Sam" }));
    expect(a).toHaveBeenCalled(); expect(d).toHaveBeenCalled();
    rerender(<ShiftSwapRequestRow from="Sam" shift="x" status="accepted" onAccept={a} />);
    expect(screen.getByText("Accepted")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<ShiftSwapRequestRow from="Sam" shift="x" status="declined" />);
    expect(screen.getByText("Declined")).toBeInTheDocument();
  });
});
describe("TrainingCertificateExpiryRow", () => {
  it("writes days and state", () => {
    const { rerender } = render(<TrainingCertificateExpiryRow certificate="First aid" daysLeft={90} />);
    expect(screen.getByText("Expires in 90 days")).toBeInTheDocument();
    expect(screen.getByText("Valid")).toBeInTheDocument();
    rerender(<TrainingCertificateExpiryRow certificate="First aid" daysLeft={1} />);
    expect(screen.getByText("Expires in 1 day")).toBeInTheDocument();
    expect(screen.getByText("Renew soon")).toBeInTheDocument();
    rerender(<TrainingCertificateExpiryRow certificate="First aid" daysLeft={0} />);
    expect(screen.getByText("Expires today")).toBeInTheDocument();
    rerender(<TrainingCertificateExpiryRow certificate="First aid" daysLeft={-3} />);
    expect(screen.getByText("Expired 3 days ago")).toBeInTheDocument();
    expect(screen.getByText("Expired")).toBeInTheDocument();
  });
});
describe("TeamRosterChipRow", () => {
  it("collapses extra names", () => {
    render(<TeamRosterChipRow names={["Ana", "Ben", "Cy", "Di", "Eli", "Fay"]} max={4} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
    expect(screen.getByText("+2 more")).toBeInTheDocument();
  });
  it("shows all when within max", () => {
    render(<TeamRosterChipRow names={["Ana", "Ben"]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });
});
describe("EquipmentCheckoutRow", () => {
  it("checks out and returns", () => {
    const o = vi.fn(); const r = vi.fn();
    const { rerender } = render(<EquipmentCheckoutRow item="Radio 3" checkedOut={false} onCheckout={o} onReturn={r} />);
    expect(screen.getByText("In the bin")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Check out Radio 3" }));
    expect(o).toHaveBeenCalled();
    rerender(<EquipmentCheckoutRow item="Radio 3" checkedOut holder="Ana" onCheckout={o} onReturn={r} />);
    expect(screen.getByText("Checked out to Ana")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Return Radio 3" }));
    expect(r).toHaveBeenCalled();
  });
});
describe("ShiftReminderPreferenceRow", () => {
  it("toggles and explains each state", () => {
    const f = vi.fn();
    const { rerender } = render(<ShiftReminderPreferenceRow checked lead="2 hours before" onCheckedChange={f} />);
    expect(screen.getByRole("status")).toHaveTextContent("Text me 2 hours before");
    fireEvent.click(screen.getByRole("switch"));
    expect(f).toHaveBeenCalledWith(false);
    rerender(<ShiftReminderPreferenceRow checked={false} onCheckedChange={f} />);
    expect(screen.getByRole("status")).toHaveTextContent("No reminders");
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "false");
  });
});
describe("EventHeadcountTile", () => {
  it("shows arrivals", () => {
    const { rerender } = render(<EventHeadcountTile present={18} expected={24} />);
    expect(screen.getByText("18 of 24 here")).toBeInTheDocument();
    expect(screen.getByText("6 still to arrive")).toBeInTheDocument();
    rerender(<EventHeadcountTile present={24} expected={24} />);
    expect(screen.getByText("Everyone is here")).toBeInTheDocument();
  });
});
describe("ThankYouHoursBadgeRow", () => {
  it("shows hours and milestone", () => {
    const { rerender } = render(<ThankYouHoursBadgeRow name="Ana" hours={50} milestone="50 hour club" />);
    expect(screen.getByText("Thank you, Ana")).toBeInTheDocument();
    expect(screen.getByText("50 hours given")).toBeInTheDocument();
    expect(screen.getByText("50 hour club")).toBeInTheDocument();
    rerender(<ThankYouHoursBadgeRow name="Ana" hours={1} />);
    expect(screen.getByText("1 hour given")).toBeInTheDocument();
  });
});
