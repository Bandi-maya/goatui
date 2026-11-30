import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { CourseFireChips } from "../src/components/course-fire-chips";
import { TableStatusTile } from "../src/components/table-status-tile";
import { AllergyAlertRow } from "../src/components/allergy-alert-row";
import { EightySixToggleRow } from "../src/components/eighty-six-toggle-row";
import { ServerSectionRow } from "../src/components/server-section-row";
import { WalkInQueueRow } from "../src/components/walk-in-queue-row";
import { TipSplitRow } from "../src/components/tip-split-row";
import { PrepStationLoadBar } from "../src/components/prep-station-load-bar";
import { CompVoidApprovalRow } from "../src/components/comp-void-approval-row";
import { ExpediterPassRow } from "../src/components/expediter-pass-row";
import { ItemTransferRow } from "../src/components/item-transfer-row";
import { PartyFitRow } from "../src/components/party-fit-row";


describe("CourseFireChips", () => {
  it("advances held to fired on click", () => {
    render(<CourseFireChips courses={[{ name: "Mains", state: "held" }]} />);
    const chip = screen.getByRole("button", { name: /Mains: Held/i });
    fireEvent.click(chip);
    expect(screen.getByRole("button", { name: /Mains: Fired/i })).toBeTruthy();
  });
});

describe("TableStatusTile", () => {
  it("renders table name and status label", () => {
    render(<TableStatusTile table="T07" status="paying" seats={4} />);
    expect(screen.getByText("T07")).toBeTruthy();
    expect(screen.getByText("Paying")).toBeTruthy();
  });
});

describe("AllergyAlertRow", () => {
  it("exposes role alert with allergy and note", () => {
    render(<AllergyAlertRow allergen="Peanut" note="Pad Thai · table T04" severity="severe" />);
    const alert = screen.getByRole("alert");
    expect(alert.textContent).toContain("Peanut");
    expect(alert.textContent).toContain("T04");
  });
});

describe("EightySixToggleRow", () => {
  it("toggles uncontrolled switch state", () => {
    render(<EightySixToggleRow item="Salmon nigiri" />);
    const sw = screen.getByRole("switch");
    expect(sw.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(sw);
    expect(sw.getAttribute("aria-checked")).toBe("true");
  });
});

describe("ServerSectionRow", () => {
  it("renders server name and assigned tables", () => {
    render(<ServerSectionRow server="Riya Kapoor" tables={["T01", "T02", "T03"]} />);
    expect(screen.getByText("Riya Kapoor")).toBeTruthy();
    expect(screen.getByText("T02")).toBeTruthy();
  });
});

describe("WalkInQueueRow", () => {
  it("calls onNotify when Notify clicked", () => {
    const onNotify = vi.fn();
    render(<WalkInQueueRow partyName="Meera" partySize={3} quotedMinutes={20} waitedMinutes={22} onNotify={onNotify} />);
    fireEvent.click(screen.getByRole("button", { name: /notify/i }));
    expect(onNotify).toHaveBeenCalledOnce();
  });
});

describe("TipSplitRow", () => {
  it("shows total and per-role shares", () => {
    render(<TipSplitRow role="Servers" people={4} sharePercent={70} amount="₹9,240" />);
    expect(screen.getByText("₹9,240")).toBeTruthy();
    expect(screen.getByText("Servers")).toBeTruthy();
    expect(screen.getByText(/70% of pool/)).toBeTruthy();
  });
});

describe("PrepStationLoadBar", () => {
  it("progressbar reflects items over capacity", () => {
    render(<PrepStationLoadBar station="Grill" activeItems={9} capacity={8} />);
    const bar = screen.getByRole("progressbar", { name: /Grill station/i });
    expect(bar.getAttribute("aria-valuenow")).toBe("9");
    expect(bar.getAttribute("aria-valuemax")).toBe("8");
  });
});

describe("CompVoidApprovalRow", () => {
  it("fires onApprove with kind shown", () => {
    const onApprove = vi.fn();
    render(<CompVoidApprovalRow kind="void" item="Burnt basque cheesecake" amount="₹650" onApprove={onApprove} />);
    fireEvent.click(screen.getByRole("button", { name: /approve/i }));
    expect(onApprove).toHaveBeenCalledOnce();
    expect(screen.getByText("void")).toBeTruthy();
  });
});

describe("ExpediterPassRow", () => {
  it("calls onRun when Run it clicked", () => {
    const onRun = vi.fn();
    render(<ExpediterPassRow orderNumber="#4128" table="T12" readySinceMinutes={4} onRun={onRun} />);
    fireEvent.click(screen.getByRole("button", { name: /run it/i }));
    expect(onRun).toHaveBeenCalledOnce();
  });
});

describe("ItemTransferRow", () => {
  it("moves item to chosen seat and reports it", () => {
    const onTransfer = vi.fn();
    render(<ItemTransferRow item="Truffle fries" fromSeat={2} seats={[1, 2, 3]} onTransfer={onTransfer} />);
    fireEvent.click(screen.getByRole("radio", { name: "3" }));
    expect(onTransfer).toHaveBeenCalledWith(3);
    expect(screen.getByText(/Moved from seat 2 to seat 3/)).toBeTruthy();
  });
});

describe("PartyFitRow", () => {
  it("renders table, seats and status", () => {
    render(<PartyFitRow table="T12" seats={6} partySize={5} status="free" />);
    expect(screen.getByText(/seats 6/)).toBeTruthy();
    expect(screen.getByText("free")).toBeTruthy();
  });
});
