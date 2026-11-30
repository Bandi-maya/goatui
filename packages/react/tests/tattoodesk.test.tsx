import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TattoodeskArrivalRow, TattoodeskContactNumberRow, TattoodeskRulesSheetRow, TattoodeskConsultNoteRow, TattoodeskGiftVoucherRow, TattoodeskLockerRow, TattoodeskRestroomKeyRow, TattoodeskRescheduleRow, TattoodeskParkingValidationRow, TattoodeskChaperoneRow, TattoodeskPagerRow, TattoodeskPriceSheetRow } from "../src";

describe("tattoodesk rows", () => {
  it("TattoodeskArrivalRow says Arrived or Not arrived", () => {
    const { rerender } = render(<TattoodeskArrivalRow arrival="Client at 10:30" arrived />);
    expect(screen.getByText("Client at 10:30")).toBeInTheDocument();
    expect(screen.getByText("Arrived")).toBeInTheDocument();
    rerender(<TattoodeskArrivalRow arrival="Client at 14:00" arrived={false} />);
    expect(screen.getByText("Client at 14:00")).toBeInTheDocument();
    expect(screen.getByText("Not arrived")).toBeInTheDocument();
  });
  it("TattoodeskContactNumberRow says Confirmed or Unconfirmed", () => {
    const { rerender } = render(<TattoodeskContactNumberRow number="Number ending 4417" confirmed />);
    expect(screen.getByText("Number ending 4417")).toBeInTheDocument();
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
    rerender(<TattoodeskContactNumberRow number="Number ending 9082" confirmed={false} />);
    expect(screen.getByText("Number ending 9082")).toBeInTheDocument();
    expect(screen.getByText("Unconfirmed")).toBeInTheDocument();
  });
  it("TattoodeskRulesSheetRow says Read or Unread", () => {
    const { rerender } = render(<TattoodeskRulesSheetRow rules="Rules sheet, page 1" read />);
    expect(screen.getByText("Rules sheet, page 1")).toBeInTheDocument();
    expect(screen.getByText("Read")).toBeInTheDocument();
    rerender(<TattoodeskRulesSheetRow rules="Rules sheet, page 2" read={false} />);
    expect(screen.getByText("Rules sheet, page 2")).toBeInTheDocument();
    expect(screen.getByText("Unread")).toBeInTheDocument();
  });
  it("TattoodeskConsultNoteRow says Filed or Not filed", () => {
    const { rerender } = render(<TattoodeskConsultNoteRow consult="Note from consult 12" filed />);
    expect(screen.getByText("Note from consult 12")).toBeInTheDocument();
    expect(screen.getByText("Filed")).toBeInTheDocument();
    rerender(<TattoodeskConsultNoteRow consult="Note from consult 13" filed={false} />);
    expect(screen.getByText("Note from consult 13")).toBeInTheDocument();
    expect(screen.getByText("Not filed")).toBeInTheDocument();
  });
  it("TattoodeskGiftVoucherRow says Redeemed or Not redeemed", () => {
    const { rerender } = render(<TattoodeskGiftVoucherRow voucher="Voucher GV-2041" redeemed />);
    expect(screen.getByText("Voucher GV-2041")).toBeInTheDocument();
    expect(screen.getByText("Redeemed")).toBeInTheDocument();
    rerender(<TattoodeskGiftVoucherRow voucher="Voucher GV-2042" redeemed={false} />);
    expect(screen.getByText("Voucher GV-2042")).toBeInTheDocument();
    expect(screen.getByText("Not redeemed")).toBeInTheDocument();
  });
  it("TattoodeskLockerRow says Assigned or Unassigned", () => {
    const { rerender } = render(<TattoodeskLockerRow locker="Locker 6" assigned />);
    expect(screen.getByText("Locker 6")).toBeInTheDocument();
    expect(screen.getByText("Assigned")).toBeInTheDocument();
    rerender(<TattoodeskLockerRow locker="Locker 7" assigned={false} />);
    expect(screen.getByText("Locker 7")).toBeInTheDocument();
    expect(screen.getByText("Unassigned")).toBeInTheDocument();
  });
  it("TattoodeskRestroomKeyRow says Lent or Returned", () => {
    const { rerender } = render(<TattoodeskRestroomKeyRow keyTag="Key tag A" lent />);
    expect(screen.getByText("Key tag A")).toBeInTheDocument();
    expect(screen.getByText("Lent")).toBeInTheDocument();
    rerender(<TattoodeskRestroomKeyRow keyTag="Key tag B" lent={false} />);
    expect(screen.getByText("Key tag B")).toBeInTheDocument();
    expect(screen.getByText("Returned")).toBeInTheDocument();
  });
  it("TattoodeskRescheduleRow says Moved or Kept", () => {
    const { rerender } = render(<TattoodeskRescheduleRow slot="Thursday 11:00" moved />);
    expect(screen.getByText("Thursday 11:00")).toBeInTheDocument();
    expect(screen.getByText("Moved")).toBeInTheDocument();
    rerender(<TattoodeskRescheduleRow slot="Friday 15:30" moved={false} />);
    expect(screen.getByText("Friday 15:30")).toBeInTheDocument();
    expect(screen.getByText("Kept")).toBeInTheDocument();
  });
  it("TattoodeskParkingValidationRow says Stamped or Not stamped", () => {
    const { rerender } = render(<TattoodeskParkingValidationRow parking="Ticket P-118" stamped />);
    expect(screen.getByText("Ticket P-118")).toBeInTheDocument();
    expect(screen.getByText("Stamped")).toBeInTheDocument();
    rerender(<TattoodeskParkingValidationRow parking="Ticket P-119" stamped={false} />);
    expect(screen.getByText("Ticket P-119")).toBeInTheDocument();
    expect(screen.getByText("Not stamped")).toBeInTheDocument();
  });
  it("TattoodeskChaperoneRow says Present or Absent", () => {
    const { rerender } = render(<TattoodeskChaperoneRow chaperone="One guest" present />);
    expect(screen.getByText("One guest")).toBeInTheDocument();
    expect(screen.getByText("Present")).toBeInTheDocument();
    rerender(<TattoodeskChaperoneRow chaperone="Two guests" present={false} />);
    expect(screen.getByText("Two guests")).toBeInTheDocument();
    expect(screen.getByText("Absent")).toBeInTheDocument();
  });
  it("TattoodeskPagerRow says Buzzed or Not buzzed", () => {
    const { rerender } = render(<TattoodeskPagerRow pager="Pager 4" buzzed />);
    expect(screen.getByText("Pager 4")).toBeInTheDocument();
    expect(screen.getByText("Buzzed")).toBeInTheDocument();
    rerender(<TattoodeskPagerRow pager="Pager 5" buzzed={false} />);
    expect(screen.getByText("Pager 5")).toBeInTheDocument();
    expect(screen.getByText("Not buzzed")).toBeInTheDocument();
  });
  it("TattoodeskPriceSheetRow says Shown or Not shown", () => {
    const { rerender } = render(<TattoodeskPriceSheetRow prices="Hourly price sheet" shown />);
    expect(screen.getByText("Hourly price sheet")).toBeInTheDocument();
    expect(screen.getByText("Shown")).toBeInTheDocument();
    rerender(<TattoodeskPriceSheetRow prices="Flat price sheet" shown={false} />);
    expect(screen.getByText("Flat price sheet")).toBeInTheDocument();
    expect(screen.getByText("Not shown")).toBeInTheDocument();
  });
});
