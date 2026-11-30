import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BoothlineFootprintMeasuredRow } from "../src/components/boothline-footprint-measured-row";
import { BoothlineCableTapedRow } from "../src/components/boothline-cable-taped-row";
import { BoothlinePropBoxUnpackedRow } from "../src/components/boothline-prop-box-unpacked-row";
import { BoothlinePaperLoadedRow } from "../src/components/boothline-paper-loaded-row";
import { BoothlineCameraTestedRow } from "../src/components/boothline-camera-tested-row";
import { BoothlineGuestBookPlacedRow } from "../src/components/boothline-guest-book-placed-row";
import { BoothlineStripTemplateApprovedRow } from "../src/components/boothline-strip-template-approved-row";
import { BoothlineAttendantArrivedRow } from "../src/components/boothline-attendant-arrived-row";
import { BoothlineGallerySharedRow } from "../src/components/boothline-gallery-shared-row";
import { BoothlineHireContractSignedRow } from "../src/components/boothline-hire-contract-signed-row";
import { BoothlineBoothWipedRow } from "../src/components/boothline-booth-wiped-row";
import { BoothlineBoothCollectedRow } from "../src/components/boothline-booth-collected-row";

describe("photo booth hire", () => {
  it("BoothlineFootprintMeasuredRow", () => {
    const { rerender } = render(<BoothlineFootprintMeasuredRow />);
    expect(screen.getByText("Not measured")).toBeTruthy();
    rerender(<BoothlineFootprintMeasuredRow measured />);
    expect(screen.getByText("Measured")).toBeTruthy();
  });
  it("BoothlineCableTapedRow", () => {
    const { rerender } = render(<BoothlineCableTapedRow />);
    expect(screen.getByText("Not taped")).toBeTruthy();
    rerender(<BoothlineCableTapedRow taped />);
    expect(screen.getByText("Taped")).toBeTruthy();
  });
  it("BoothlinePropBoxUnpackedRow", () => {
    const { rerender } = render(<BoothlinePropBoxUnpackedRow />);
    expect(screen.getByText("Not unpacked")).toBeTruthy();
    rerender(<BoothlinePropBoxUnpackedRow unpacked />);
    expect(screen.getByText("Unpacked")).toBeTruthy();
  });
  it("BoothlinePaperLoadedRow", () => {
    const { rerender } = render(<BoothlinePaperLoadedRow />);
    expect(screen.getByText("Not loaded")).toBeTruthy();
    rerender(<BoothlinePaperLoadedRow loaded />);
    expect(screen.getByText("Loaded")).toBeTruthy();
  });
  it("BoothlineCameraTestedRow", () => {
    const { rerender } = render(<BoothlineCameraTestedRow />);
    expect(screen.getByText("Not tested")).toBeTruthy();
    rerender(<BoothlineCameraTestedRow tested />);
    expect(screen.getByText("Tested")).toBeTruthy();
  });
  it("BoothlineGuestBookPlacedRow", () => {
    const { rerender } = render(<BoothlineGuestBookPlacedRow />);
    expect(screen.getByText("Not placed")).toBeTruthy();
    rerender(<BoothlineGuestBookPlacedRow placed />);
    expect(screen.getByText("Placed")).toBeTruthy();
  });
  it("BoothlineStripTemplateApprovedRow", () => {
    const { rerender } = render(<BoothlineStripTemplateApprovedRow />);
    expect(screen.getByText("Not approved")).toBeTruthy();
    rerender(<BoothlineStripTemplateApprovedRow approved />);
    expect(screen.getByText("Approved")).toBeTruthy();
  });
  it("BoothlineAttendantArrivedRow", () => {
    const { rerender } = render(<BoothlineAttendantArrivedRow />);
    expect(screen.getByText("Not arrived")).toBeTruthy();
    rerender(<BoothlineAttendantArrivedRow arrived />);
    expect(screen.getByText("Arrived")).toBeTruthy();
  });
  it("BoothlineGallerySharedRow", () => {
    const { rerender } = render(<BoothlineGallerySharedRow />);
    expect(screen.getByText("Not shared")).toBeTruthy();
    rerender(<BoothlineGallerySharedRow shared />);
    expect(screen.getByText("Shared")).toBeTruthy();
  });
  it("BoothlineHireContractSignedRow", () => {
    const { rerender } = render(<BoothlineHireContractSignedRow />);
    expect(screen.getByText("Not signed")).toBeTruthy();
    rerender(<BoothlineHireContractSignedRow signed />);
    expect(screen.getByText("Signed")).toBeTruthy();
  });
  it("BoothlineBoothWipedRow", () => {
    const { rerender } = render(<BoothlineBoothWipedRow />);
    expect(screen.getByText("Not wiped")).toBeTruthy();
    rerender(<BoothlineBoothWipedRow wiped />);
    expect(screen.getByText("Wiped")).toBeTruthy();
  });
  it("BoothlineBoothCollectedRow", () => {
    const { rerender } = render(<BoothlineBoothCollectedRow />);
    expect(screen.getByText("Not collected")).toBeTruthy();
    rerender(<BoothlineBoothCollectedRow collected />);
    expect(screen.getByText("Collected")).toBeTruthy();
  });
});
