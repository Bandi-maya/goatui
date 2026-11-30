import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { KeycutBlankRow } from "../src/components/keycut-blank-row";
import { KeycutCutMethodRow } from "../src/components/keycut-cut-method-row";
import { KeycutBittingRow } from "../src/components/keycut-bitting-row";
import { KeycutDepthGaugeRow } from "../src/components/keycut-depth-gauge-row";
import { KeycutDeburRow } from "../src/components/keycut-debur-row";
import { KeycutTestTurnRow } from "../src/components/keycut-test-turn-row";
import { KeycutTransponderRow } from "../src/components/keycut-transponder-row";
import { KeycutCylinderRepinRow } from "../src/components/keycut-cylinder-repin-row";
import { KeycutMasterSuiteRow } from "../src/components/keycut-master-suite-row";
import { KeycutKeyRingRow } from "../src/components/keycut-key-ring-row";
import { KeycutColourCapRow } from "../src/components/keycut-colour-cap-row";
import { KeycutStampRow } from "../src/components/keycut-stamp-row";

describe("locksmith key cutting counter UI", () => {
  it("KeycutBlankRow picks the dimple blank", () => {
    render(<KeycutBlankRow />);
    fireEvent.click(screen.getByRole("button", { name: /dimple/i }));
    expect(screen.getByRole("status").textContent).toMatch(/drilled pits/i);
  });

  it("KeycutCutMethodRow picks cut to code", () => {
    render(<KeycutCutMethodRow />);
    fireEvent.click(screen.getByRole("button", { name: /cut to code/i }));
    expect(screen.getByRole("status").textContent).toMatch(/machine dials it in/i);
  });

  it("KeycutBittingRow marks the depths read", () => {
    render(<KeycutBittingRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it read/i }));
    expect(screen.getByRole("status").textContent).toMatch(/cuts to the card/i);
  });

  it("KeycutDepthGaugeRow marks the gauge zeroed", () => {
    render(<KeycutDepthGaugeRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it zeroed/i }));
    expect(screen.getByRole("status").textContent).toMatch(/start honest/i);
  });

  it("KeycutDeburRow marks the key deburred", () => {
    render(<KeycutDeburRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it deburred/i }));
    expect(screen.getByRole("status").textContent).toMatch(/will not shave the lock/i);
  });

  it("KeycutTestTurnRow marks the test turn done", () => {
    render(<KeycutTestTurnRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it tested/i }));
    expect(screen.getByRole("status").textContent).toMatch(/goes in the bag/i);
  });

  it("KeycutTransponderRow marks the chip cloned", () => {
    render(<KeycutTransponderRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it cloned/i }));
    expect(screen.getByRole("status").textContent).toMatch(/answers the immobiliser/i);
  });

  it("KeycutCylinderRepinRow marks the cylinder repinned", () => {
    render(<KeycutCylinderRepinRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it repinned/i }));
    expect(screen.getByRole("status").textContent).toMatch(/turns nothing now/i);
  });

  it("KeycutMasterSuiteRow marks the suite pinned", () => {
    render(<KeycutMasterSuiteRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it pinned/i }));
    expect(screen.getByRole("status").textContent).toMatch(/walks the whole row/i);
  });

  it("KeycutKeyRingRow picks the leather fob", () => {
    render(<KeycutKeyRingRow />);
    fireEvent.click(screen.getByRole("button", { name: /leather fob/i }));
    expect(screen.getByRole("status").textContent).toMatch(/regulars carry them/i);
  });

  it("KeycutColourCapRow picks the blue cap", () => {
    render(<KeycutColourCapRow />);
    fireEvent.click(screen.getByRole("button", { name: /blue cap/i }));
    expect(screen.getByRole("status").textContent).toMatch(/leaves together/i);
  });

  it("KeycutStampRow marks the key stamped", () => {
    render(<KeycutStampRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it stamped/i }));
    expect(screen.getByRole("status").textContent).toMatch(/will ask questions/i);
  });

  it("renders every component to static markup", () => {
    const html = renderToStaticMarkup(
      <>
        <KeycutBlankRow />
        <KeycutCutMethodRow />
        <KeycutBittingRow />
        <KeycutDepthGaugeRow />
        <KeycutDeburRow />
        <KeycutTestTurnRow />
        <KeycutTransponderRow />
        <KeycutCylinderRepinRow />
        <KeycutMasterSuiteRow />
        <KeycutKeyRingRow />
        <KeycutColourCapRow />
        <KeycutStampRow />
      </>
    );
    expect(html).toContain("The blank");
    expect(html).toContain("The cut");
    expect(html).toContain("Bitting");
    expect(html).toContain("Depth gauge");
    expect(html).toContain("Deburring");
    expect(html).toContain("Test turn");
    expect(html).toContain("Transponder");
    expect(html).toContain("Repinning");
    expect(html).toContain("Master suite");
    expect(html).toContain("The ring");
    expect(html).toContain("Colour caps");
    expect(html).toContain("The stamp");
  });
});
