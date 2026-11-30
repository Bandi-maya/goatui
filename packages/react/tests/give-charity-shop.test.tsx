import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GiveItemTypeRow } from "../src/components/give-item-type-row";
import { GiveBagCountRow } from "../src/components/give-bag-count-row";
import { GiveGiftAidStatusRow } from "../src/components/give-gift-aid-status-row";
import { GiveAcceptedItemsRow } from "../src/components/give-accepted-items-row";
import { GiveFurnitureFireLabelRow } from "../src/components/give-furniture-fire-label-row";
import { GiveBricABracBoxRow } from "../src/components/give-bric-a-brac-box-row";
import { GiveThankYouNoteRow } from "../src/components/give-thank-you-note-row";
import { GiveSortingBayRow } from "../src/components/give-sorting-bay-row";
import { GiveElectricalTestedRow } from "../src/components/give-electrical-tested-row";
import { GiveDonorNameOnFileRow } from "../src/components/give-donor-name-on-file-row";
import { GiveBookRackRow } from "../src/components/give-book-rack-row";
import { GiveClothesRailRow } from "../src/components/give-clothes-rail-row";

describe("give charity shop", () => {
  it("GiveItemTypeRow", () => {
    const { rerender } = render(<GiveItemTypeRow />);
    expect(screen.getByText("Not logged")).toBeTruthy();
    rerender(<GiveItemTypeRow logged />);
    expect(screen.getByText("Logged")).toBeTruthy();
  });
  it("GiveBagCountRow", () => {
    const { rerender } = render(<GiveBagCountRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<GiveBagCountRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("GiveGiftAidStatusRow", () => {
    const { rerender } = render(<GiveGiftAidStatusRow />);
    expect(screen.getByText("Not signed")).toBeTruthy();
    rerender(<GiveGiftAidStatusRow signed />);
    expect(screen.getByText("Signed")).toBeTruthy();
  });
  it("GiveAcceptedItemsRow", () => {
    const { rerender } = render(<GiveAcceptedItemsRow />);
    expect(screen.getByText("Pending")).toBeTruthy();
    rerender(<GiveAcceptedItemsRow accepted />);
    expect(screen.getByText("Accepted")).toBeTruthy();
  });
  it("GiveFurnitureFireLabelRow", () => {
    const { rerender } = render(<GiveFurnitureFireLabelRow />);
    expect(screen.getByText("Label missing")).toBeTruthy();
    rerender(<GiveFurnitureFireLabelRow present />);
    expect(screen.getByText("Label present")).toBeTruthy();
  });
  it("GiveBricABracBoxRow", () => {
    const { rerender } = render(<GiveBricABracBoxRow />);
    expect(screen.getByText("Unsorted")).toBeTruthy();
    rerender(<GiveBricABracBoxRow sorted />);
    expect(screen.getByText("Sorted")).toBeTruthy();
  });
  it("GiveThankYouNoteRow", () => {
    const { rerender } = render(<GiveThankYouNoteRow />);
    expect(screen.getByText("Not sent")).toBeTruthy();
    rerender(<GiveThankYouNoteRow sent />);
    expect(screen.getByText("Sent")).toBeTruthy();
  });
  it("GiveSortingBayRow", () => {
    const { rerender } = render(<GiveSortingBayRow />);
    expect(screen.getByText("In use")).toBeTruthy();
    rerender(<GiveSortingBayRow free />);
    expect(screen.getByText("Free")).toBeTruthy();
  });
  it("GiveElectricalTestedRow", () => {
    const { rerender } = render(<GiveElectricalTestedRow />);
    expect(screen.getByText("Not tested")).toBeTruthy();
    rerender(<GiveElectricalTestedRow tested />);
    expect(screen.getByText("Tested")).toBeTruthy();
  });
  it("GiveDonorNameOnFileRow", () => {
    const { rerender } = render(<GiveDonorNameOnFileRow />);
    expect(screen.getByText("Not on file")).toBeTruthy();
    rerender(<GiveDonorNameOnFileRow onFile />);
    expect(screen.getByText("On file")).toBeTruthy();
  });
  it("GiveBookRackRow", () => {
    const { rerender } = render(<GiveBookRackRow />);
    expect(screen.getByText("Empty")).toBeTruthy();
    rerender(<GiveBookRackRow stocked />);
    expect(screen.getByText("Stocked")).toBeTruthy();
  });
  it("GiveClothesRailRow", () => {
    const { rerender } = render(<GiveClothesRailRow />);
    expect(screen.getByText("Space free")).toBeTruthy();
    rerender(<GiveClothesRailRow full />);
    expect(screen.getByText("Full")).toBeTruthy();
  });
});
