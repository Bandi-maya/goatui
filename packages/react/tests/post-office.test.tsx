import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ServiceSpeedPriceRow } from "../src/components/service-speed-price-row";
import { TrackedVsStandardRow } from "../src/components/tracked-vs-standard-row";
import { InsuranceCoverAddOnRow } from "../src/components/insurance-cover-add-on-row";
import { DropOffPointRow } from "../src/components/drop-off-point-row";
import { LabelPrintedAtHomeRow } from "../src/components/label-printed-at-home-row";
import { CollectionFromBranchRow } from "../src/components/collection-from-branch-row";
import { RestrictedItemsNoteRow } from "../src/components/restricted-items-note-row";
import { InternationalZonePriceRow } from "../src/components/international-zone-price-row";
import { ProofOfPostageRow } from "../src/components/proof-of-postage-row";
import { ParcelMaxDimensionsRow } from "../src/components/parcel-max-dimensions-row";
import { PackagingMaterialAddOnRow } from "../src/components/packaging-material-add-on-row";
import { PostageStampBookRow } from "../src/components/postage-stamp-book-row";

describe("post office", () => {
  it("service select", () => {
    const fn = vi.fn();
    render(<ServiceSpeedPriceRow onSelectedChange={fn} />);
    expect(screen.getByText("$14.50")).toBeTruthy();
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("tracked or standard", () => {
    const { rerender } = render(<TrackedVsStandardRow />);
    expect(screen.getByText("Tracked")).toBeTruthy();
    rerender(<TrackedVsStandardRow tracked={false} />);
    expect(screen.getByText("Standard")).toBeTruthy();
  });
  it("insurance add", () => {
    const fn = vi.fn();
    render(<InsuranceCoverAddOnRow onAddedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Added" })).toBeTruthy();
  });
  it("drop off open or closed", () => {
    const { rerender } = render(<DropOffPointRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<DropOffPointRow open={false} />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("label printed", () => {
    const { rerender } = render(<LabelPrintedAtHomeRow />);
    expect(screen.getByText("Not printed")).toBeTruthy();
    rerender(<LabelPrintedAtHomeRow printed />);
    expect(screen.getByText("Printed")).toBeTruthy();
  });
  it("branch ready", () => {
    const { rerender } = render(<CollectionFromBranchRow />);
    expect(screen.getByText("On its way")).toBeTruthy();
    rerender(<CollectionFromBranchRow ready />);
    expect(screen.getByText("Ready to collect")).toBeTruthy();
  });
  it("restricted status", () => {
    const { rerender } = render(<RestrictedItemsNoteRow />);
    expect(screen.getByText("Limited")).toBeTruthy();
    rerender(<RestrictedItemsNoteRow status="accepted" />);
    expect(screen.getByText("Accepted")).toBeTruthy();
    rerender(<RestrictedItemsNoteRow status="not-accepted" />);
    expect(screen.getByText("Not accepted")).toBeTruthy();
  });
  it("zone select", () => {
    const fn = vi.fn();
    render(<InternationalZonePriceRow onSelectedChange={fn} />);
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("proof issued", () => {
    const { rerender } = render(<ProofOfPostageRow />);
    expect(screen.getByText("Receipt issued")).toBeTruthy();
    rerender(<ProofOfPostageRow issued={false} />);
    expect(screen.getByText("No receipt")).toBeTruthy();
  });
  it("dimensions fit", () => {
    const { rerender } = render(<ParcelMaxDimensionsRow />);
    expect(screen.getByText("Fits")).toBeTruthy();
    rerender(<ParcelMaxDimensionsRow fits={false} />);
    expect(screen.getByText("Too large")).toBeTruthy();
  });
  it("packaging add", () => {
    const fn = vi.fn();
    render(<PackagingMaterialAddOnRow onAddedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("stamp book select", () => {
    const fn = vi.fn();
    render(<PostageStampBookRow onSelectedChange={fn} />);
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
});
