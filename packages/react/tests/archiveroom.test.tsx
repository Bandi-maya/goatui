import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ArchiveroomMapChestRow, ArchiveroomMicrofilmReaderRow, ArchiveroomBookCradleRow, ArchiveroomPencilPotRow, ArchiveroomReadingLampRow, ArchiveroomDeedBoxRow, ArchiveroomLedgerShelfRow, ArchiveroomHumidityDialRow, ArchiveroomVisitorBookRow, ArchiveroomScannerLidRow, ArchiveroomSilenceSignRow, ArchiveroomCopyFormRow } from "../src";

describe("archiveroom rows", () => {
  it("ArchiveroomMapChestRow says Locked or Unlocked", () => {
    const { rerender } = render(<ArchiveroomMapChestRow chest="Chest by the window" locked />);
    expect(screen.getByText("Chest by the window")).toBeInTheDocument();
    expect(screen.getByText("Locked")).toBeInTheDocument();
    rerender(<ArchiveroomMapChestRow chest="Chest by the stairs" locked={false} />);
    expect(screen.getByText("Chest by the stairs")).toBeInTheDocument();
    expect(screen.getByText("Unlocked")).toBeInTheDocument();
  });
  it("ArchiveroomMicrofilmReaderRow says Switched off or Left on", () => {
    const { rerender } = render(<ArchiveroomMicrofilmReaderRow reader="Reader in bay one" switchedOff />);
    expect(screen.getByText("Reader in bay one")).toBeInTheDocument();
    expect(screen.getByText("Switched off")).toBeInTheDocument();
    rerender(<ArchiveroomMicrofilmReaderRow reader="Reader in bay two" switchedOff={false} />);
    expect(screen.getByText("Reader in bay two")).toBeInTheDocument();
    expect(screen.getByText("Left on")).toBeInTheDocument();
  });
  it("ArchiveroomBookCradleRow says Placed or Not placed", () => {
    const { rerender } = render(<ArchiveroomBookCradleRow cradle="Cradle at table one" placed />);
    expect(screen.getByText("Cradle at table one")).toBeInTheDocument();
    expect(screen.getByText("Placed")).toBeInTheDocument();
    rerender(<ArchiveroomBookCradleRow cradle="Cradle at table two" placed={false} />);
    expect(screen.getByText("Cradle at table two")).toBeInTheDocument();
    expect(screen.getByText("Not placed")).toBeInTheDocument();
  });
  it("ArchiveroomPencilPotRow says Stocked or Short", () => {
    const { rerender } = render(<ArchiveroomPencilPotRow pencils="Pot on the long table" stocked />);
    expect(screen.getByText("Pot on the long table")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<ArchiveroomPencilPotRow pencils="Pot on the side table" stocked={false} />);
    expect(screen.getByText("Pot on the side table")).toBeInTheDocument();
    expect(screen.getByText("Short")).toBeInTheDocument();
  });
  it("ArchiveroomReadingLampRow says Working or Faulty", () => {
    const { rerender } = render(<ArchiveroomReadingLampRow lamp="Lamp at the north desk" working />);
    expect(screen.getByText("Lamp at the north desk")).toBeInTheDocument();
    expect(screen.getByText("Working")).toBeInTheDocument();
    rerender(<ArchiveroomReadingLampRow lamp="Lamp at the south desk" working={false} />);
    expect(screen.getByText("Lamp at the south desk")).toBeInTheDocument();
    expect(screen.getByText("Faulty")).toBeInTheDocument();
  });
  it("ArchiveroomDeedBoxRow says Returned or Out", () => {
    const { rerender } = render(<ArchiveroomDeedBoxRow deeds="Box of parish deeds" returned />);
    expect(screen.getByText("Box of parish deeds")).toBeInTheDocument();
    expect(screen.getByText("Returned")).toBeInTheDocument();
    rerender(<ArchiveroomDeedBoxRow deeds="Box of estate deeds" returned={false} />);
    expect(screen.getByText("Box of estate deeds")).toBeInTheDocument();
    expect(screen.getByText("Out")).toBeInTheDocument();
  });
  it("ArchiveroomLedgerShelfRow says Shelved or Unshelved", () => {
    const { rerender } = render(<ArchiveroomLedgerShelfRow ledgers="Ledgers for the market" shelved />);
    expect(screen.getByText("Ledgers for the market")).toBeInTheDocument();
    expect(screen.getByText("Shelved")).toBeInTheDocument();
    rerender(<ArchiveroomLedgerShelfRow ledgers="Ledgers for the mill" shelved={false} />);
    expect(screen.getByText("Ledgers for the mill")).toBeInTheDocument();
    expect(screen.getByText("Unshelved")).toBeInTheDocument();
  });
  it("ArchiveroomHumidityDialRow says Checked or Not checked", () => {
    const { rerender } = render(<ArchiveroomHumidityDialRow dial="Dial in the strong room" checked />);
    expect(screen.getByText("Dial in the strong room")).toBeInTheDocument();
    expect(screen.getByText("Checked")).toBeInTheDocument();
    rerender(<ArchiveroomHumidityDialRow dial="Dial in the map room" checked={false} />);
    expect(screen.getByText("Dial in the map room")).toBeInTheDocument();
    expect(screen.getByText("Not checked")).toBeInTheDocument();
  });
  it("ArchiveroomVisitorBookRow says Signed or Unsigned", () => {
    const { rerender } = render(<ArchiveroomVisitorBookRow book="Book at the front desk" signed />);
    expect(screen.getByText("Book at the front desk")).toBeInTheDocument();
    expect(screen.getByText("Signed")).toBeInTheDocument();
    rerender(<ArchiveroomVisitorBookRow book="Book at the side door" signed={false} />);
    expect(screen.getByText("Book at the side door")).toBeInTheDocument();
    expect(screen.getByText("Unsigned")).toBeInTheDocument();
  });
  it("ArchiveroomScannerLidRow says Closed or Open", () => {
    const { rerender } = render(<ArchiveroomScannerLidRow scanner="Scanner by the window" closed />);
    expect(screen.getByText("Scanner by the window")).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
    rerender(<ArchiveroomScannerLidRow scanner="Scanner by the stairs" closed={false} />);
    expect(screen.getByText("Scanner by the stairs")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
  });
  it("ArchiveroomSilenceSignRow says Displayed or Not displayed", () => {
    const { rerender } = render(<ArchiveroomSilenceSignRow sign="Sign on the main door" displayed />);
    expect(screen.getByText("Sign on the main door")).toBeInTheDocument();
    expect(screen.getByText("Displayed")).toBeInTheDocument();
    rerender(<ArchiveroomSilenceSignRow sign="Sign on the inner door" displayed={false} />);
    expect(screen.getByText("Sign on the inner door")).toBeInTheDocument();
    expect(screen.getByText("Not displayed")).toBeInTheDocument();
  });
  it("ArchiveroomCopyFormRow says Stamped or Unstamped", () => {
    const { rerender } = render(<ArchiveroomCopyFormRow form="Form for the street map" stamped />);
    expect(screen.getByText("Form for the street map")).toBeInTheDocument();
    expect(screen.getByText("Stamped")).toBeInTheDocument();
    rerender(<ArchiveroomCopyFormRow form="Form for the school log" stamped={false} />);
    expect(screen.getByText("Form for the school log")).toBeInTheDocument();
    expect(screen.getByText("Unstamped")).toBeInTheDocument();
  });
});
