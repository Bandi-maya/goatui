import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DonationSlotRow } from "../src/components/donation-slot-row";
import { EligibilityChecklistRow } from "../src/components/eligibility-checklist-row";
import { HaemoglobinReadingTile } from "../src/components/haemoglobin-reading-tile";
import { DonationIntervalChip } from "../src/components/donation-interval-chip";
import { BloodGroupChip } from "../src/components/blood-group-chip";
import { DriveQueueTile } from "../src/components/drive-queue-tile";
import { PostDonationRestRow } from "../src/components/post-donation-rest-row";
import { DonorMilestoneTile } from "../src/components/donor-milestone-tile";
import { UrgentNeedAlertRow } from "../src/components/urgent-need-alert-row";
import { ScreeningResultRow } from "../src/components/screening-result-row";
import { VolunteerShiftRow } from "../src/components/volunteer-shift-row";
import { ThankYouCertificateRow } from "../src/components/thank-you-certificate-row";

describe("blood donation family", () => {
  it("DonationSlotRow words beds and shows the right button per state", () => {
    const book = vi.fn(), cancel = vi.fn();
    const { rerender } = render(<DonationSlotRow time="10:00 am" site="Hall" bedsLeft={3} state="open" onBook={book} onCancel={cancel} />);
    expect(screen.getByText("3 beds left")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Book slot" }));
    expect(book).toHaveBeenCalledTimes(1);
    rerender(<DonationSlotRow time="10:00 am" site="Hall" bedsLeft={1} state="open" />);
    expect(screen.getByText("Last bed")).toBeTruthy();
    rerender(<DonationSlotRow time="10:00 am" site="Hall" bedsLeft={1} state="booked" onCancel={cancel} />);
    expect(screen.getByText("Booked for you")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Cancel booking" }));
    expect(cancel).toHaveBeenCalledTimes(1);
    rerender(<DonationSlotRow time="10:00 am" site="Hall" bedsLeft={0} state="full" />);
    expect(screen.getByText("Slot full")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("EligibilityChecklistRow counts, completes and points to the nurse", () => {
    const fn = vi.fn();
    render(<EligibilityChecklistRow items={[{ id: "a", label: "Feel well" }, { id: "b", label: "Have ID" }]} onCheckedChange={fn} />);
    expect(screen.getByText("0 of 2 confirmed")).toBeTruthy();
    expect(screen.getByText("The nurse makes the final call on the day.")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: "Feel well" }));
    expect(fn).toHaveBeenLastCalledWith(["a"]);
    expect(screen.getByText("1 of 2 confirmed")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: "Have ID" }));
    expect(screen.getByText("Checklist complete")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: "Have ID" }));
    expect(screen.getByText("1 of 2 confirmed")).toBeTruthy();
  });
  it("EligibilityChecklistRow follows controlled ids", () => {
    render(<EligibilityChecklistRow items={[{ id: "a", label: "Feel well" }]} checked={["a"]} />);
    expect(screen.getByText("Checklist complete")).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByText("Checklist complete")).toBeTruthy();
  });
  it("HaemoglobinReadingTile compares to the supplied minimum and says it is not a diagnosis", () => {
    const { rerender } = render(<HaemoglobinReadingTile value={14.1} min={12.5} max={17} />);
    expect(screen.getByText("Within the drive range")).toBeTruthy();
    expect(screen.getByText("Drive minimum 12.5 g/dL")).toBeTruthy();
    expect(screen.getByText(/not a diagnosis/)).toBeTruthy();
    rerender(<HaemoglobinReadingTile value={11.8} min={12.5} max={17} />);
    expect(screen.getByText("Below the drive range")).toBeTruthy();
  });
  it("DonationIntervalChip words the gap and eligibility from the supplied minimum", () => {
    const { rerender } = render(<DonationIntervalChip daysSince={140} minDays={112} />);
    expect(screen.getByText("Last gave 140 days ago")).toBeTruthy();
    expect(screen.getByText("Eligible again")).toBeTruthy();
    rerender(<DonationIntervalChip daysSince={96} minDays={112} />);
    expect(screen.getByText("Eligible in 16 days")).toBeTruthy();
    rerender(<DonationIntervalChip daysSince={111} minDays={112} />);
    expect(screen.getByText("Eligible in 1 day")).toBeTruthy();
  });
  it("BloodGroupChip draws the group and reads it in full", () => {
    const { rerender } = render(<BloodGroupChip type="O" positive={false} />);
    expect(screen.getByLabelText("Blood group O negative")).toBeTruthy();
    expect(screen.getByText("O-")).toBeTruthy();
    rerender(<BloodGroupChip type="AB" positive />);
    expect(screen.getByLabelText("Blood group AB positive")).toBeTruthy();
    expect(screen.getByText("AB positive")).toBeTruthy();
  });
  it("DriveQueueTile words short, busy and long waits", () => {
    const { rerender } = render(<DriveQueueTile location="Hall" hours="Open until 6:00 pm" waiting={1} waitMinutes={10} />);
    expect(screen.getByText("Short wait")).toBeTruthy();
    expect(screen.getByText("1 person waiting")).toBeTruthy();
    rerender(<DriveQueueTile location="Hall" hours="h" waiting={9} waitMinutes={28} />);
    expect(screen.getByText("Busy")).toBeTruthy();
    rerender(<DriveQueueTile location="Hall" hours="h" waiting={22} waitMinutes={55} />);
    expect(screen.getByText("Long wait")).toBeTruthy();
    expect(screen.getByText("22 people waiting")).toBeTruthy();
  });
  it("PostDonationRestRow words the countdown and the finish", () => {
    const { rerender } = render(<PostDonationRestRow minutesLeft={8} totalMinutes={15} />);
    expect(screen.getByText("Rest for 8 more min")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("47");
    expect(screen.getByText("Have a drink and a snack while you rest.")).toBeTruthy();
    rerender(<PostDonationRestRow minutesLeft={0} totalMinutes={15} />);
    expect(screen.getByText("Rest done, take your time getting up")).toBeTruthy();
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100");
  });
  it("DonorMilestoneTile words progress and the reached state", () => {
    const { rerender } = render(<DonorMilestoneTile donations={7} nextAt={10} nextBadge="Silver donor" />);
    expect(screen.getByText("3 more donations to Silver donor")).toBeTruthy();
    rerender(<DonorMilestoneTile donations={9} nextAt={10} nextBadge="Silver donor" />);
    expect(screen.getByText("1 more donation to Silver donor")).toBeTruthy();
    rerender(<DonorMilestoneTile donations={10} nextAt={10} nextBadge="Silver donor" />);
    expect(screen.getByText("Milestone reached: Silver donor")).toBeTruthy();
  });
  it("UrgentNeedAlertRow is an alert with the need and a Book now button", () => {
    const fn = vi.fn();
    render(<UrgentNeedAlertRow group="O negative" units={40} site="Hall" deadline="by Friday" onBook={fn} />);
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("Urgent need")).toBeTruthy();
    expect(screen.getByText("O negative, 40 units needed")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Book now" }));
    expect(fn).toHaveBeenCalledTimes(1);
  });
  it("ScreeningResultRow words in range and outside range", () => {
    const { rerender } = render(<ScreeningResultRow test="Pulse" value="72 bpm" range="50 to 100 bpm" state="in-range" />);
    expect(screen.getByText("In range")).toBeTruthy();
    expect(screen.getByText("Range 50 to 100 bpm")).toBeTruthy();
    rerender(<ScreeningResultRow test="Pulse" value="104 bpm" range="50 to 100 bpm" state="review" />);
    expect(screen.getByText("Outside range, ask the nurse")).toBeTruthy();
  });
  it("VolunteerShiftRow signs up and withdraws, and hides the button when full", () => {
    const fn = vi.fn();
    const { rerender } = render(<VolunteerShiftRow role="Desk" time="9 to 12" spotsLeft={2} onSignedUpChange={fn} />);
    expect(screen.getByText("2 spots left")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Sign up" }));
    expect(screen.getByText("You are signed up")).toBeTruthy();
    expect(fn).toHaveBeenCalledWith(true);
    fireEvent.click(screen.getByRole("button", { name: "Withdraw" }));
    expect(screen.getByText("2 spots left")).toBeTruthy();
    rerender(<VolunteerShiftRow role="Desk" time="t" spotsLeft={0} />);
    expect(screen.getByText("Shift full")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<VolunteerShiftRow role="Desk" time="t" spotsLeft={0} signedUp />);
    expect(screen.getByRole("button", { name: "Withdraw" })).toBeTruthy();
  });
  it("ThankYouCertificateRow downloads only when ready", () => {
    const fn = vi.fn();
    const { rerender } = render(<ThankYouCertificateRow donor="Amara" donations={10} issued="14 Jun" ready onDownload={fn} />);
    expect(screen.getByText("Thank you, Amara")).toBeTruthy();
    expect(screen.getByText("For 10 donations, issued 14 Jun")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Download certificate" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<ThankYouCertificateRow donor="Amara" donations={1} issued="today" ready={false} />);
    expect(screen.getByText("Being prepared")).toBeTruthy();
    expect(screen.getByText("For 1 donation, issued today")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
