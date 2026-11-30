import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { BobbinWindRow } from "../src/components/bobbin-wind-row";
import { BobbinPresserFootRow } from "../src/components/bobbin-presser-foot-row";
import { BobbinBulbRow } from "../src/components/bobbin-bulb-row";
import { BobbinServiceTierRow } from "../src/components/bobbin-service-tier-row";
import { BobbinTensionRow } from "../src/components/bobbin-tension-row";
import { BobbinTimingRow } from "../src/components/bobbin-timing-row";
import { BobbinBeltRow } from "../src/components/bobbin-belt-row";
import { BobbinMotorRow } from "../src/components/bobbin-motor-row";
import { BobbinPedalRow } from "../src/components/bobbin-pedal-row";
import { BobbinStitchPlateRow } from "../src/components/bobbin-stitch-plate-row";
import { BobbinOilingRow } from "../src/components/bobbin-oiling-row";
import { BobbinCaseRow } from "../src/components/bobbin-case-row";

describe("sewing machine repair shop UI", () => {
  it("BobbinWindRow picks the Class 66 bobbin", () => {
    render(<BobbinWindRow />);
    fireEvent.click(screen.getByRole("button", { name: /class 66/i }));
    expect(screen.getByRole("status").textContent).toMatch(/saturdays/i);
  });

  it("BobbinPresserFootRow picks the zipper foot", () => {
    render(<BobbinPresserFootRow />);
    fireEvent.click(screen.getByRole("button", { name: /zipper/i }));
    expect(screen.getByRole("status").textContent).toMatch(/cushion covers/i);
  });

  it("BobbinBulbRow picks the LED bulb", () => {
    render(<BobbinBulbRow />);
    fireEvent.click(screen.getByRole("button", { name: /led/i }));
    expect(screen.getByRole("status").textContent).toMatch(/outlives the machine/i);
  });

  it("BobbinServiceTierRow picks the overhaul", () => {
    render(<BobbinServiceTierRow />);
    fireEvent.click(screen.getByRole("button", { name: /overhaul/i }));
    expect(screen.getByRole("status").textContent).toMatch(/better than it arrived/i);
  });

  it("BobbinTensionRow marks the tension balanced", () => {
    render(<BobbinTensionRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it balanced/i }));
    expect(screen.getByRole("status").textContent).toMatch(/no loops on top/i);
  });

  it("BobbinTimingRow marks the hook timed", () => {
    render(<BobbinTimingRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it timed/i }));
    expect(screen.getByRole("status").textContent).toMatch(/zigzag both catch/i);
  });

  it("BobbinBeltRow marks the belt fitted", () => {
    render(<BobbinBeltRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it fitted/i }));
    expect(screen.getByRole("status").textContent).toMatch(/pulls denim/i);
  });

  it("BobbinMotorRow marks the motor serviced", () => {
    render(<BobbinMotorRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it serviced/i }));
    expect(screen.getByRole("status").textContent).toMatch(/no spark smell/i);
  });

  it("BobbinPedalRow marks the pedal smooth", () => {
    render(<BobbinPedalRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it smooth/i }));
    expect(screen.getByRole("status").textContent).toMatch(/no jump at the start/i);
  });

  it("BobbinStitchPlateRow marks the plate replaced", () => {
    render(<BobbinStitchPlateRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it replaced/i }));
    expect(screen.getByRole("status").textContent).toMatch(/chiffon slides/i);
  });

  it("BobbinOilingRow marks the machine oiled", () => {
    render(<BobbinOilingRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it oiled/i }));
    expect(screen.getByRole("status").textContent).toMatch(/scrap seam clean/i);
  });

  it("BobbinCaseRow marks the case swapped", () => {
    render(<BobbinCaseRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it swapped/i }));
    expect(screen.getByRole("status").textContent).toMatch(/one steady pull/i);
  });

  it("renders every component to static markup", () => {
    const html = renderToStaticMarkup(
      <>
        <BobbinWindRow />
        <BobbinPresserFootRow />
        <BobbinBulbRow />
        <BobbinServiceTierRow />
        <BobbinTensionRow />
        <BobbinTimingRow />
        <BobbinBeltRow />
        <BobbinMotorRow />
        <BobbinPedalRow />
        <BobbinStitchPlateRow />
        <BobbinOilingRow />
        <BobbinCaseRow />
      </>
    );
    expect(html).toContain("Winding the bobbin");
    expect(html).toContain("The presser foot");
    expect(html).toContain("The lamp");
    expect(html).toContain("The service");
    expect(html).toContain("Tension");
    expect(html).toContain("Hook timing");
    expect(html).toContain("Drive belt");
    expect(html).toContain("The motor");
    expect(html).toContain("Foot control");
    expect(html).toContain("Stitch plate");
    expect(html).toContain("Oiling");
    expect(html).toContain("Bobbin case");
  });
});
