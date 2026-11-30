import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TipVanTrailerRuleRow } from "../src/components/tip-van-trailer-rule-row";
import { TipHazardousDropOffRow } from "../src/components/tip-hazardous-drop-off-row";
import { TipElectricalRecyclingRow } from "../src/components/tip-electrical-recycling-row";
import { TipGardenWasteBagRow } from "../src/components/tip-garden-waste-bag-row";
import { TipReuseShopRow } from "../src/components/tip-reuse-shop-row";
import { TipVisitCountRow } from "../src/components/tip-visit-count-row";
import { TipSkipFullRow } from "../src/components/tip-skip-full-row";
import { TipProofOfAddressRow } from "../src/components/tip-proof-of-address-row";
import { TipMattressRecyclingRow } from "../src/components/tip-mattress-recycling-row";
import { TipCardboardCompactorRow } from "../src/components/tip-cardboard-compactor-row";
import { TipStaffHelpOnSiteRow } from "../src/components/tip-staff-help-on-site-row";
import { TipPlasterboardRow } from "../src/components/tip-plasterboard-row";

describe("tip recycling centre", () => {
  it("TipVanTrailerRuleRow", () => {
    const { rerender } = render(<TipVanTrailerRuleRow />);
    expect(screen.getByText("No permit")).toBeTruthy();
    rerender(<TipVanTrailerRuleRow permitNeeded />);
    expect(screen.getByText("Permit needed")).toBeTruthy();
  });
  it("TipHazardousDropOffRow", () => {
    const { rerender } = render(<TipHazardousDropOffRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<TipHazardousDropOffRow open={false} />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("TipElectricalRecyclingRow", () => {
    const { rerender } = render(<TipElectricalRecyclingRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<TipElectricalRecyclingRow open={false} />);
    expect(screen.getByText("Full")).toBeTruthy();
  });
  it("TipGardenWasteBagRow", () => {
    const { rerender } = render(<TipGardenWasteBagRow />);
    expect(screen.getByText("Accepted")).toBeTruthy();
    rerender(<TipGardenWasteBagRow accepted={false} />);
    expect(screen.getByText("Not accepted")).toBeTruthy();
  });
  it("TipReuseShopRow", () => {
    const { rerender } = render(<TipReuseShopRow />);
    expect(screen.getByText("Closed")).toBeTruthy();
    rerender(<TipReuseShopRow open />);
    expect(screen.getByText("Open")).toBeTruthy();
  });
  it("TipVisitCountRow", () => {
    const { rerender } = render(<TipVisitCountRow />);
    expect(screen.getByText("Within limit")).toBeTruthy();
    rerender(<TipVisitCountRow limitReached />);
    expect(screen.getByText("Limit reached")).toBeTruthy();
  });
  it("TipSkipFullRow", () => {
    const { rerender } = render(<TipSkipFullRow />);
    expect(screen.getByText("Space free")).toBeTruthy();
    rerender(<TipSkipFullRow full />);
    expect(screen.getByText("Full")).toBeTruthy();
  });
  it("TipProofOfAddressRow", () => {
    const { rerender } = render(<TipProofOfAddressRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<TipProofOfAddressRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("TipMattressRecyclingRow", () => {
    const { rerender } = render(<TipMattressRecyclingRow />);
    expect(screen.getByText("Not accepting")).toBeTruthy();
    rerender(<TipMattressRecyclingRow accepting />);
    expect(screen.getByText("Accepting")).toBeTruthy();
  });
  it("TipCardboardCompactorRow", () => {
    const { rerender } = render(<TipCardboardCompactorRow />);
    expect(screen.getByText("Working")).toBeTruthy();
    rerender(<TipCardboardCompactorRow working={false} />);
    expect(screen.getByText("Out of order")).toBeTruthy();
  });
  it("TipStaffHelpOnSiteRow", () => {
    const { rerender } = render(<TipStaffHelpOnSiteRow />);
    expect(screen.getByText("On duty")).toBeTruthy();
    rerender(<TipStaffHelpOnSiteRow onDuty={false} />);
    expect(screen.getByText("Off duty")).toBeTruthy();
  });
  it("TipPlasterboardRow", () => {
    const { rerender } = render(<TipPlasterboardRow />);
    expect(screen.getByText("Not accepting")).toBeTruthy();
    rerender(<TipPlasterboardRow accepting />);
    expect(screen.getByText("Accepting")).toBeTruthy();
  });
});
