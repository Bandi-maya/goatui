import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LostpropFoundDateRow, LostpropClaimantContactRow, LostpropDescriptionMatchRow, LostpropBinLocationRow, LostpropHoldPeriodRow, LostpropPostageRow, LostpropDisposalRow, LostpropValuableSealRow, LostpropPhoneChargeRow, LostpropUmbrellaRackRow, LostpropSignatureLogRow, LostpropPoliceReportRow } from "../src";

describe("lostprop rows", () => {
  it("LostpropFoundDateRow says Logged or Not logged", () => {
    const { rerender } = render(<LostpropFoundDateRow found="Found Monday" logged />);
    expect(screen.getByText("Found Monday")).toBeInTheDocument();
    expect(screen.getByText("Logged")).toBeInTheDocument();
    rerender(<LostpropFoundDateRow found="Found Friday" logged={false} />);
    expect(screen.getByText("Found Friday")).toBeInTheDocument();
    expect(screen.getByText("Not logged")).toBeInTheDocument();
  });
  it("LostpropClaimantContactRow says Reached or Not reached", () => {
    const { rerender } = render(<LostpropClaimantContactRow claimant="Claimant by phone" reached />);
    expect(screen.getByText("Claimant by phone")).toBeInTheDocument();
    expect(screen.getByText("Reached")).toBeInTheDocument();
    rerender(<LostpropClaimantContactRow claimant="Claimant by email" reached={false} />);
    expect(screen.getByText("Claimant by email")).toBeInTheDocument();
    expect(screen.getByText("Not reached")).toBeInTheDocument();
  });
  it("LostpropDescriptionMatchRow says Matched or Not matched", () => {
    const { rerender } = render(<LostpropDescriptionMatchRow description="Blue scarf, wool" matched />);
    expect(screen.getByText("Blue scarf, wool")).toBeInTheDocument();
    expect(screen.getByText("Matched")).toBeInTheDocument();
    rerender(<LostpropDescriptionMatchRow description="Black umbrella, long" matched={false} />);
    expect(screen.getByText("Black umbrella, long")).toBeInTheDocument();
    expect(screen.getByText("Not matched")).toBeInTheDocument();
  });
  it("LostpropBinLocationRow says Shelved or Not shelved", () => {
    const { rerender } = render(<LostpropBinLocationRow bin="Bin 3, top shelf" shelved />);
    expect(screen.getByText("Bin 3, top shelf")).toBeInTheDocument();
    expect(screen.getByText("Shelved")).toBeInTheDocument();
    rerender(<LostpropBinLocationRow bin="Bin 8, floor" shelved={false} />);
    expect(screen.getByText("Bin 8, floor")).toBeInTheDocument();
    expect(screen.getByText("Not shelved")).toBeInTheDocument();
  });
  it("LostpropHoldPeriodRow says Within hold or Expired", () => {
    const { rerender } = render(<LostpropHoldPeriodRow hold="Hold until the 14th" withinHold />);
    expect(screen.getByText("Hold until the 14th")).toBeInTheDocument();
    expect(screen.getByText("Within hold")).toBeInTheDocument();
    rerender(<LostpropHoldPeriodRow hold="Hold until the 2nd" withinHold={false} />);
    expect(screen.getByText("Hold until the 2nd")).toBeInTheDocument();
    expect(screen.getByText("Expired")).toBeInTheDocument();
  });
  it("LostpropPostageRow says Posted or Not posted", () => {
    const { rerender } = render(<LostpropPostageRow parcel="Parcel for item 214" posted />);
    expect(screen.getByText("Parcel for item 214")).toBeInTheDocument();
    expect(screen.getByText("Posted")).toBeInTheDocument();
    rerender(<LostpropPostageRow parcel="Parcel for item 219" posted={false} />);
    expect(screen.getByText("Parcel for item 219")).toBeInTheDocument();
    expect(screen.getByText("Not posted")).toBeInTheDocument();
  });
  it("LostpropDisposalRow says Disposed or Kept", () => {
    const { rerender } = render(<LostpropDisposalRow disposal="Perishable items" disposed />);
    expect(screen.getByText("Perishable items")).toBeInTheDocument();
    expect(screen.getByText("Disposed")).toBeInTheDocument();
    rerender(<LostpropDisposalRow disposal="Damaged items" disposed={false} />);
    expect(screen.getByText("Damaged items")).toBeInTheDocument();
    expect(screen.getByText("Kept")).toBeInTheDocument();
  });
  it("LostpropValuableSealRow says Sealed or Unsealed", () => {
    const { rerender } = render(<LostpropValuableSealRow seal="Seal number 5521" sealed />);
    expect(screen.getByText("Seal number 5521")).toBeInTheDocument();
    expect(screen.getByText("Sealed")).toBeInTheDocument();
    rerender(<LostpropValuableSealRow seal="Seal number 5522" sealed={false} />);
    expect(screen.getByText("Seal number 5522")).toBeInTheDocument();
    expect(screen.getByText("Unsealed")).toBeInTheDocument();
  });
  it("LostpropPhoneChargeRow says Charged or Not charged", () => {
    const { rerender } = render(<LostpropPhoneChargeRow phone="Phone in grey case" charged />);
    expect(screen.getByText("Phone in grey case")).toBeInTheDocument();
    expect(screen.getByText("Charged")).toBeInTheDocument();
    rerender(<LostpropPhoneChargeRow phone="Phone in red case" charged={false} />);
    expect(screen.getByText("Phone in red case")).toBeInTheDocument();
    expect(screen.getByText("Not charged")).toBeInTheDocument();
  });
  it("LostpropUmbrellaRackRow says Racked or Not racked", () => {
    const { rerender } = render(<LostpropUmbrellaRackRow umbrella="Umbrella with wooden handle" racked />);
    expect(screen.getByText("Umbrella with wooden handle")).toBeInTheDocument();
    expect(screen.getByText("Racked")).toBeInTheDocument();
    rerender(<LostpropUmbrellaRackRow umbrella="Umbrella with strap" racked={false} />);
    expect(screen.getByText("Umbrella with strap")).toBeInTheDocument();
    expect(screen.getByText("Not racked")).toBeInTheDocument();
  });
  it("LostpropSignatureLogRow says Signed or Unsigned", () => {
    const { rerender } = render(<LostpropSignatureLogRow signature="Collection for item 214" signed />);
    expect(screen.getByText("Collection for item 214")).toBeInTheDocument();
    expect(screen.getByText("Signed")).toBeInTheDocument();
    rerender(<LostpropSignatureLogRow signature="Collection for item 220" signed={false} />);
    expect(screen.getByText("Collection for item 220")).toBeInTheDocument();
    expect(screen.getByText("Unsigned")).toBeInTheDocument();
  });
  it("LostpropPoliceReportRow says Reported or Not reported", () => {
    const { rerender } = render(<LostpropPoliceReportRow report="Report for wallet" reported />);
    expect(screen.getByText("Report for wallet")).toBeInTheDocument();
    expect(screen.getByText("Reported")).toBeInTheDocument();
    rerender(<LostpropPoliceReportRow report="Report for keys" reported={false} />);
    expect(screen.getByText("Report for keys")).toBeInTheDocument();
    expect(screen.getByText("Not reported")).toBeInTheDocument();
  });
});
