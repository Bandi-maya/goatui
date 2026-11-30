import * as React from "react";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen, fireEvent } from "@testing-library/react";

import { TowNeededRow } from "../src/components/tow-needed-row";
import { CallOutFeeRow } from "../src/components/call-out-fee-row";
import { JumpStartRow } from "../src/components/jump-start-row";
import { TyreChangeRow } from "../src/components/tyre-change-row";
import { WrongFuelRow } from "../src/components/wrong-fuel-row";
import { LockoutRow } from "../src/components/lockout-row";
import { FuelDeliveryRow } from "../src/components/fuel-delivery-row";
import { BatteryReplaceRow } from "../src/components/battery-replace-row";
import { DiagnosticScanRow } from "../src/components/diagnostic-scan-row";
import { PreMotCheckRow } from "../src/components/pre-mot-check-row";
import { CourtesyCarRow } from "../src/components/courtesy-car-row";
import { CollectionReturnRow } from "../src/components/collection-return-row";

describe("mobile mechanic and roadside breakdown UI", () => {
  it("TowNeededRow arranges the tow", () => {
    render(<TowNeededRow />);
    fireEvent.click(screen.getByRole("button", { name: /arrange the tow/i }));
    expect(screen.getByRole("status").textContent).toMatch(/malthouse garage/i);
  });

  it("CallOutFeeRow lists what is included", () => {
    render(<CallOutFeeRow />);
    fireEvent.click(screen.getByRole("button", { name: /what's included/i }));
    expect(screen.getByText(/first half hour/i)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/approve the quote/i);
  });

  it("JumpStartRow books the boost", () => {
    render(<JumpStartRow />);
    fireEvent.click(screen.getByRole("button", { name: /book a jump start/i }));
    expect(screen.getByRole("status").textContent).toMatch(/ten minutes away/i);
  });

  it("TyreChangeRow switches the boot answer", () => {
    render(<TyreChangeRow />);
    fireEvent.click(screen.getByRole("button", { name: /no spare in the boot/i }));
    expect(screen.getByRole("status").textContent).toMatch(/tyre depot/i);
  });

  it("WrongFuelRow switches the mix", () => {
    render(<WrongFuelRow />);
    fireEvent.click(screen.getByRole("button", { name: /diesel in a petrol/i }));
    expect(screen.getByRole("status").textContent).toMatch(/lines flushed/i);
  });

  it("LockoutRow sends help", () => {
    render(<LockoutRow />);
    fireEvent.click(screen.getByRole("button", { name: /send someone out/i }));
    expect(screen.getByRole("status").textContent).toMatch(/stay by the car/i);
  });

  it("FuelDeliveryRow notes the fuel", () => {
    render(<FuelDeliveryRow />);
    fireEvent.click(screen.getByRole("button", { name: /diesel/i }));
    expect(screen.getByRole("status").textContent).toMatch(/diesel noted/i);
  });

  it("BatteryReplaceRow confirms the size", () => {
    render(<BatteryReplaceRow />);
    fireEvent.click(screen.getByRole("button", { name: /check the van has my size/i }));
    expect(screen.getByRole("status").textContent).toMatch(/on the shelf/i);
  });

  it("DiagnosticScanRow shows the sample readout", () => {
    render(<DiagnosticScanRow />);
    fireEvent.click(screen.getByRole("button", { name: /see a sample readout/i }));
    expect(screen.getByText(/P0171/)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/rough cost/i);
  });

  it("PreMotCheckRow lists the checks", () => {
    render(<PreMotCheckRow />);
    fireEvent.click(screen.getByRole("button", { name: /what we check/i }));
    expect(screen.getByText(/tyre tread/i)).toBeTruthy();
    expect(screen.getByRole("status").textContent).toMatch(/agreed first/i);
  });

  it("CourtesyCarRow reserves the runaround", () => {
    render(<CourtesyCarRow />);
    fireEvent.click(screen.getByRole("button", { name: /reserve the runaround/i }));
    expect(screen.getByRole("status").textContent).toMatch(/signature/i);
  });

  it("CollectionReturnRow picks the window", () => {
    render(<CollectionReturnRow />);
    fireEvent.click(screen.getByRole("button", { name: /evening collect/i }));
    expect(screen.getByRole("status").textContent).toMatch(/glovebox/i);
  });

  it("all twelve render from props on the server", () => {
    const html = renderToStaticMarkup(
      <div>
        <TowNeededRow garage="Hilltop Garage" />
        <CallOutFeeRow fee="£75" />
        <JumpStartRow price="£45" />
        <TyreChangeRow price="£40" />
        <WrongFuelRow price="£200" />
        <LockoutRow price="£60" />
        <FuelDeliveryRow litres="ten litres" />
        <BatteryReplaceRow warranty="five-year warranty" />
        <DiagnosticScanRow sampleCode="P0300" />
        <PreMotCheckRow price="£50" />
        <CourtesyCarRow car="Nigel the Note" />
        <CollectionReturnRow radius="8 miles" />
      </div>
    );
    expect(html).toMatch(/Hilltop Garage/);
    expect(html).toMatch(/Nigel the Note/);
    expect(html).toMatch(/Diagnostic scan/);
  });
});
