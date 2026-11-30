import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PrintpickupOrderMatchedRow } from "../src/components/printpickup-order-matched-row";
import { PrintpickupPrintsCountedRow } from "../src/components/printpickup-prints-counted-row";
import { PrintpickupEnvelopeSealedRow } from "../src/components/printpickup-envelope-sealed-row";
import { PrintpickupFrameWrappedRow } from "../src/components/printpickup-frame-wrapped-row";
import { PrintpickupCollectorNameCheckedRow } from "../src/components/printpickup-collector-name-checked-row";
import { PrintpickupBalanceSettledRow } from "../src/components/printpickup-balance-settled-row";
import { PrintpickupUsbReturnedRow } from "../src/components/printpickup-usb-returned-row";
import { PrintpickupPrintsInspectedRow } from "../src/components/printpickup-prints-inspected-row";
import { PrintpickupReprintSlipAddedRow } from "../src/components/printpickup-reprint-slip-added-row";
import { PrintpickupShelfLabelledRow } from "../src/components/printpickup-shelf-labelled-row";
import { PrintpickupCollectionSignedRow } from "../src/components/printpickup-collection-signed-row";
import { PrintpickupStorageDaysNotedRow } from "../src/components/printpickup-storage-days-noted-row";

describe("print pickup desk", () => {
  it("PrintpickupOrderMatchedRow", () => {
    const { rerender } = render(<PrintpickupOrderMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<PrintpickupOrderMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("PrintpickupPrintsCountedRow", () => {
    const { rerender } = render(<PrintpickupPrintsCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<PrintpickupPrintsCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("PrintpickupEnvelopeSealedRow", () => {
    const { rerender } = render(<PrintpickupEnvelopeSealedRow />);
    expect(screen.getByText("Not sealed")).toBeTruthy();
    rerender(<PrintpickupEnvelopeSealedRow sealed />);
    expect(screen.getByText("Sealed")).toBeTruthy();
  });
  it("PrintpickupFrameWrappedRow", () => {
    const { rerender } = render(<PrintpickupFrameWrappedRow />);
    expect(screen.getByText("Not wrapped")).toBeTruthy();
    rerender(<PrintpickupFrameWrappedRow wrapped />);
    expect(screen.getByText("Wrapped")).toBeTruthy();
  });
  it("PrintpickupCollectorNameCheckedRow", () => {
    const { rerender } = render(<PrintpickupCollectorNameCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<PrintpickupCollectorNameCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("PrintpickupBalanceSettledRow", () => {
    const { rerender } = render(<PrintpickupBalanceSettledRow />);
    expect(screen.getByText("Not settled")).toBeTruthy();
    rerender(<PrintpickupBalanceSettledRow settled />);
    expect(screen.getByText("Settled")).toBeTruthy();
  });
  it("PrintpickupUsbReturnedRow", () => {
    const { rerender } = render(<PrintpickupUsbReturnedRow />);
    expect(screen.getByText("Not returned")).toBeTruthy();
    rerender(<PrintpickupUsbReturnedRow returned />);
    expect(screen.getByText("Returned")).toBeTruthy();
  });
  it("PrintpickupPrintsInspectedRow", () => {
    const { rerender } = render(<PrintpickupPrintsInspectedRow />);
    expect(screen.getByText("Not inspected")).toBeTruthy();
    rerender(<PrintpickupPrintsInspectedRow inspected />);
    expect(screen.getByText("Inspected")).toBeTruthy();
  });
  it("PrintpickupReprintSlipAddedRow", () => {
    const { rerender } = render(<PrintpickupReprintSlipAddedRow />);
    expect(screen.getByText("Not added")).toBeTruthy();
    rerender(<PrintpickupReprintSlipAddedRow added />);
    expect(screen.getByText("Added")).toBeTruthy();
  });
  it("PrintpickupShelfLabelledRow", () => {
    const { rerender } = render(<PrintpickupShelfLabelledRow />);
    expect(screen.getByText("Not labelled")).toBeTruthy();
    rerender(<PrintpickupShelfLabelledRow labelled />);
    expect(screen.getByText("Labelled")).toBeTruthy();
  });
  it("PrintpickupCollectionSignedRow", () => {
    const { rerender } = render(<PrintpickupCollectionSignedRow />);
    expect(screen.getByText("Not signed")).toBeTruthy();
    rerender(<PrintpickupCollectionSignedRow signed />);
    expect(screen.getByText("Signed")).toBeTruthy();
  });
  it("PrintpickupStorageDaysNotedRow", () => {
    const { rerender } = render(<PrintpickupStorageDaysNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<PrintpickupStorageDaysNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
});
