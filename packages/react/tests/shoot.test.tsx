import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ShootBookingRow } from "../src/components/shoot-booking-row";
import { ShotListItemRow } from "../src/components/shot-list-item-row";
import { GalleryDeliveryTile } from "../src/components/gallery-delivery-tile";
import { ClientFavouritesRow } from "../src/components/client-favourites-row";
import { EditingTurnaroundChip } from "../src/components/editing-turnaround-chip";
import { LicenceUsageNoteRow } from "../src/components/licence-usage-note-row";
import { LocationScoutRow } from "../src/components/location-scout-row";
import { GoldenHourTile } from "../src/components/golden-hour-tile";
import { ModelReleaseRow } from "../src/components/model-release-row";
import { PrintOrderRow } from "../src/components/print-order-row";
import { GearBatteryCheckRow } from "../src/components/gear-battery-check-row";
import { RetouchRequestRow } from "../src/components/retouch-request-row";

describe("photography shoot family", () => {
  it("ShootBookingRow words each state and sends the deposit link only while due", () => {
    const fn = vi.fn();
    const { rerender } = render(<ShootBookingRow client="C" kind="Portraits" when="Sat" state="deposit-due" onSendDeposit={fn} />);
    expect(screen.getByText("Deposit due")).toBeTruthy();
    expect(screen.getByText("Portraits, Sat")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Send deposit link" }));
    expect(fn).toHaveBeenCalledTimes(1);
    for (const [s, w] of [["enquiry", "Enquiry, not confirmed"], ["booked", "Booked"], ["shot", "Shot, ready to edit"], ["cancelled", "Cancelled"]] as const) {
      rerender(<ShootBookingRow client="C" kind="k" when="w" state={s} />);
      expect(screen.getByText(w)).toBeTruthy();
      expect(screen.queryByRole("button")).toBeNull();
    }
  });
  it("ShotListItemRow toggles uncontrolled, follows controlled and flags must have", () => {
    const fn = vi.fn();
    const { rerender } = render(<ShotListItemRow number={2} shot="Pier" detail="35 mm" mustHave onCapturedChange={fn} />);
    expect(screen.getByText("Must have")).toBeTruthy();
    expect(screen.getByText("To shoot")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByText("Captured")).toBeTruthy();
    expect(fn).toHaveBeenCalledWith(true);
    rerender(<ShotListItemRow number={2} shot="Pier" captured={false} />);
    fireEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByText("To shoot")).toBeTruthy();
    expect(screen.queryByText("Must have")).toBeNull();
  });
  it("GalleryDeliveryTile words ready, late, behind and on track", () => {
    const { rerender } = render(<GalleryDeliveryTile gallery="G" edited={42} total={60} due="Fri" daysLeft={6} />);
    expect(screen.getByText("On track, due Fri")).toBeTruthy();
    expect(screen.getByText("70 percent edited")).toBeTruthy();
    rerender(<GalleryDeliveryTile gallery="G" edited={20} total={40} due="Mon" daysLeft={2} />);
    expect(screen.getByText("Behind, due in 2 days")).toBeTruthy();
    rerender(<GalleryDeliveryTile gallery="G" edited={25} total={30} due="Sat" daysLeft={-1} />);
    expect(screen.getByText("Late by 1 day")).toBeTruthy();
    rerender(<GalleryDeliveryTile gallery="G" edited={15} total={15} due="Thu" daysLeft={1} />);
    expect(screen.getByText("Ready to deliver")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("15");
  });
  it("ClientFavouritesRow words short, complete and over and reminds only while short", () => {
    const fn = vi.fn();
    const { rerender } = render(<ClientFavouritesRow client="C" chosen={14} allowed={20} onRemind={fn} />);
    expect(screen.getByText("14 of 20 chosen")).toBeTruthy();
    expect(screen.getByText("Choose 6 more")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Send reminder" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<ClientFavouritesRow client="C" chosen={10} allowed={10} />);
    expect(screen.getByText("Selection complete")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<ClientFavouritesRow client="C" chosen={13} allowed={10} />);
    expect(screen.getByText("Over by 3, extras are charged")).toBeTruthy();
  });
  it("EditingTurnaroundChip words days and rush", () => {
    const { rerender } = render(<EditingTurnaroundChip days={14} />);
    expect(screen.getByText("back in 14 days")).toBeTruthy();
    rerender(<EditingTurnaroundChip days={1} rush />);
    expect(screen.getByText("Rush, back in 1 day")).toBeTruthy();
  });
  it("LicenceUsageNoteRow states what is and is not allowed per scope", () => {
    const { rerender } = render(<LicenceUsageNoteRow scope="personal" term="Forever" />);
    expect(screen.getByText("Personal use")).toBeTruthy();
    expect(screen.getByText("Term: Forever")).toBeTruthy();
    rerender(<LicenceUsageNoteRow scope="web" term="2 years" note="Credit us." />);
    expect(screen.getByText("Web and social use")).toBeTruthy();
    expect(screen.getByText("Credit us.")).toBeTruthy();
    rerender(<LicenceUsageNoteRow scope="commercial" term="1 year" />);
    expect(screen.getByText("Commercial use")).toBeTruthy();
    expect(screen.getByText(/Resale of the images themselves/)).toBeTruthy();
  });
  it("LocationScoutRow words each state", () => {
    const { rerender } = render(<LocationScoutRow place="P" note="n" drive="15 min" state="approved" />);
    expect(screen.getByText("Approved")).toBeTruthy();
    expect(screen.getByText("15 min drive")).toBeTruthy();
    for (const [s, w] of [["idea", "Idea, not scouted"], ["scouted", "Scouted"], ["permit-needed", "Permit needed"], ["rejected", "Ruled out"]] as const) {
      rerender(<LocationScoutRow place="P" note="n" drive="d" state={s} />);
      expect(screen.getByText(w)).toBeTruthy();
    }
  });
  it("GoldenHourTile words before, open, low and passed", () => {
    const { rerender } = render(<GoldenHourTile from="7:58 pm" to="8:42 pm" minutesUntil={130} />);
    expect(screen.getByText("7:58 pm to 8:42 pm")).toBeTruthy();
    expect(screen.getByText("Opens in 2 h 10 min")).toBeTruthy();
    rerender(<GoldenHourTile from="a" to="b" minutesUntil={20} />);
    expect(screen.getByText("Opens in 20 min")).toBeTruthy();
    rerender(<GoldenHourTile from="a" to="b" minutesUntil={0} minutesLeft={32} />);
    expect(screen.getByText("Open now, 32 min left")).toBeTruthy();
    rerender(<GoldenHourTile from="a" to="b" minutesUntil={-44} minutesLeft={0} />);
    expect(screen.getByText("Window has passed")).toBeTruthy();
  });
  it("ModelReleaseRow words each state, flags minors and sends only while not sent", () => {
    const fn = vi.fn();
    const { rerender } = render(<ModelReleaseRow person="L" state="not-sent" onSend={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Send release" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<ModelReleaseRow person="B" state="sent" minor />);
    expect(screen.getByText("Sent, waiting for a signature")).toBeTruthy();
    expect(screen.getByText("Under 18, a guardian must sign")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<ModelReleaseRow person="D" state="signed" />);
    expect(screen.getByText("Signed")).toBeTruthy();
    rerender(<ModelReleaseRow person="S" state="declined" />);
    expect(screen.getByText("Declined, do not publish")).toBeTruthy();
  });
  it("PrintOrderRow marks the current step and delivery", () => {
    const { rerender, container } = render(<PrintOrderRow order="3 prints" client="C" step={1} total={84} />);
    expect(screen.getByText("$84")).toBeTruthy();
    expect(screen.getByText("Now: At the lab")).toBeTruthy();
    expect(container.querySelector('[aria-current="step"]')?.textContent).toContain("At the lab");
    rerender(<PrintOrderRow order="3 prints" client="C" step={3} total={84} />);
    expect(screen.getByText("Delivered to the client")).toBeTruthy();
  });
  it("GearBatteryCheckRow words charge levels and spares", () => {
    const { rerender } = render(<GearBatteryCheckRow item="Body" percent={96} spares={2} />);
    expect(screen.getByText("Charged")).toBeTruthy();
    expect(screen.getByText("2 spares packed")).toBeTruthy();
    rerender(<GearBatteryCheckRow item="Body" percent={55} spares={1} />);
    expect(screen.getByText("Top up before the shoot")).toBeTruthy();
    expect(screen.getByText("1 spare packed")).toBeTruthy();
    rerender(<GearBatteryCheckRow item="Body" percent={18} spares={0} />);
    expect(screen.getByText("Charge now")).toBeTruthy();
    expect(screen.getByText("No spare battery packed")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("18");
  });
  it("RetouchRequestRow words each state and asks only when info is needed", () => {
    const fn = vi.fn();
    const { rerender } = render(<RetouchRequestRow image="IMG_1" request="Crop" state="needs-info" onAsk={fn} />);
    expect(screen.getByText("Needs more info from you")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Ask a question" }));
    expect(fn).toHaveBeenCalledTimes(1);
    for (const [s, w] of [["requested", "Requested"], ["in-progress", "In progress"], ["done", "Done"]] as const) {
      rerender(<RetouchRequestRow image="IMG_1" request="Crop" state={s} />);
      expect(screen.getByText(w)).toBeTruthy();
      expect(screen.queryByRole("button")).toBeNull();
    }
  });
});
