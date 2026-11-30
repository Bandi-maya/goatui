import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LostItemReportRow } from "../src/components/lost-item-report-row";
import { ItemDescriptionRow } from "../src/components/item-description-row";
import { LostWhereWhenRow } from "../src/components/lost-where-when-row";
import { FoundMatchRow } from "../src/components/found-match-row";
import { OwnershipProofRow } from "../src/components/ownership-proof-row";
import { CollectionHoursRow } from "../src/components/collection-hours-row";
import { HeldUntilRow } from "../src/components/held-until-row";
import { ItemPhotoRow } from "../src/components/item-photo-row";
import { CourierReturnFeeRow } from "../src/components/courier-return-fee-row";
import { ItemDispositionRow } from "../src/components/item-disposition-row";
import { ContactPreferenceRow } from "../src/components/contact-preference-row";
import { CaseReferenceRow } from "../src/components/case-reference-row";

describe("lost property family", () => {
  it("LostItemReportRow reports and withdraws", () => {
    const fn = vi.fn();
    render(<LostItemReportRow item="Backpack" onReportedChange={fn} />);
    expect(screen.getByText("Not reported yet")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Report lost item" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Reported as lost")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Withdraw report" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("ItemDescriptionRow shows category and fallback marks", () => {
    render(<ItemDescriptionRow item="Phone" category="phone" />);
    expect(screen.getByText("Phone", { selector: "span" })).toBeTruthy();
    expect(screen.getByText("No marks given")).toBeTruthy();
  });
  it("LostWhereWhenRow reads Not sure when missing", () => {
    render(<LostWhereWhenRow when="Tuesday" />);
    expect(screen.getByText("Not sure")).toBeTruthy();
    expect(screen.getByText("Tuesday")).toBeTruthy();
  });
  it("FoundMatchRow records the decision", () => {
    const fn = vi.fn();
    render(<FoundMatchRow item="Bag" foundAt="Northgate" level="possible" onDecisionChange={fn} />);
    expect(screen.getByText("Possible match")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "This is mine" }));
    expect(fn).toHaveBeenCalledWith("mine");
    expect(screen.getByText("You said this is yours")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Not mine" }));
    expect(screen.getByText("You said this is not yours")).toBeTruthy();
  });
  it("OwnershipProofRow counts proofs", () => {
    const fn = vi.fn();
    render(<OwnershipProofRow proofs={[{ id: "a", label: "Photo", provided: true }, { id: "b", label: "ID" }]} onProofChange={fn} />);
    expect(screen.getByText("1 of 2 given")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("checkbox")[1]);
    expect(fn).toHaveBeenCalledWith("b", true);
    expect(screen.getByText("2 of 2 given")).toBeTruthy();
  });
  it("CollectionHoursRow words open and closed", () => {
    const { rerender } = render(<CollectionHoursRow office="O" openNow slots={[{ days: "Mon to Fri", hours: "09:00 to 17:00" }]} />);
    expect(screen.getByText("Open now")).toBeTruthy();
    expect(screen.getByText("09:00 to 17:00")).toBeTruthy();
    rerender(<CollectionHoursRow office="O" openNow={false} slots={[]} />);
    expect(screen.getByText("Closed now")).toBeTruthy();
  });
  it("HeldUntilRow words days left", () => {
    const { rerender } = render(<HeldUntilRow item="Bag" until="12 Dec" daysLeft={9} />);
    expect(screen.getByText("Held for 9 more days")).toBeTruthy();
    expect(screen.queryByText("Collect soon")).toBeNull();
    rerender(<HeldUntilRow item="Bag" until="5 Dec" daysLeft={1} />);
    expect(screen.getByText("Held for 1 more day")).toBeTruthy();
    expect(screen.getByText("Collect soon")).toBeTruthy();
    rerender(<HeldUntilRow item="Bag" until="1 Dec" daysLeft={-2} />);
    expect(screen.getByText("Hold ended 2 days ago")).toBeTruthy();
  });
  it("ItemPhotoRow steps and stops at the ends", () => {
    const fn = vi.fn();
    render(<ItemPhotoRow photos={[{ id: "a", src: "a.png", alt: "A" }, { id: "b", src: "b.png", alt: "B" }]} onIndexChange={fn} />);
    expect(screen.getByText("Photo 1 of 2")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Previous photo" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Next photo" }));
    expect(fn).toHaveBeenCalledWith(1);
    expect(screen.getByText("Photo 2 of 2")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Next photo" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("ItemPhotoRow reads No photo yet when empty", () => {
    render(<ItemPhotoRow photos={[]} />);
    expect(screen.getByText("No photo yet")).toBeTruthy();
  });
  it("CourierReturnFeeRow words the fee", () => {
    const fn = vi.fn();
    render(<CourierReturnFeeRow courier="Swift" fee={8.5} onCheckedChange={fn} />);
    expect(screen.getByText("Collect in person, you pay nothing")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch"));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Courier return chosen, you pay $8.50")).toBeTruthy();
  });
  it("ItemDispositionRow words each status", () => {
    const { rerender } = render(<ItemDispositionRow item="Umbrella" status="donated" date="9 Dec" />);
    expect(screen.getByText("Donated, 9 Dec")).toBeTruthy();
    rerender(<ItemDispositionRow item="Umbrella" status="disposed" />);
    expect(screen.getByText("Disposed of")).toBeTruthy();
  });
  it("ContactPreferenceRow selects a channel", () => {
    const fn = vi.fn();
    render(<ContactPreferenceRow channels={[{ id: "s", name: "Text message" }, { id: "m", name: "Email" }]} defaultSelected="s" onSelectedChange={fn} />);
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("m");
    expect(screen.getAllByRole("radio")[1].getAttribute("aria-checked")).toBe("true");
  });
  it("CaseReferenceRow copies and says Copied", () => {
    const fn = vi.fn();
    render(<CaseReferenceRow reference="LP-1" onReferenceCopy={fn} className="mx-auto" />);
    fireEvent.click(screen.getByRole("button", { name: "Copy reference" }));
    expect(fn).toHaveBeenCalledWith("LP-1");
    expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy();
  });
});
