import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { AtelierChalkMarkRow } from "../src/components/atelier-chalk-mark-row";
import { AtelierThreadMatchRow } from "../src/components/atelier-thread-match-row";
import { AtelierSeamRipRow } from "../src/components/atelier-seam-rip-row";
import { AtelierOverlockRow } from "../src/components/atelier-overlock-row";
import { AtelierInterfacingRow } from "../src/components/atelier-interfacing-row";
import { AtelierMonogramRow } from "../src/components/atelier-monogram-row";
import { AtelierBiasBindingRow } from "../src/components/atelier-bias-binding-row";
import { AtelierLaceTrimRow } from "../src/components/atelier-lace-trim-row";
import { AtelierButtonholeStyleRow } from "../src/components/atelier-buttonhole-style-row";
import { AtelierPatternGradeRow } from "../src/components/atelier-pattern-grade-row";
import { AtelierShoulderPadRow } from "../src/components/atelier-shoulder-pad-row";
import { AtelierCollarRollRow } from "../src/components/atelier-collar-roll-row";

describe("atelier tailor alterations UI", () => {
  it("AtelierChalkMarkRow marks the chalk done", () => {
    render(<AtelierChalkMarkRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark them done/i }));
    expect(screen.getByRole("status").textContent).toMatch(/Every line the pinning asked for/i);
  });

  it("AtelierThreadMatchRow picks a contrast thread", () => {
    render(<AtelierThreadMatchRow />);
    fireEvent.click(screen.getByRole("button", { name: /contrast/i }));
    expect(screen.getByRole("status").textContent).toMatch(/bolder topstitching/i);
  });

  it("AtelierSeamRipRow marks the seams opened", () => {
    render(<AtelierSeamRipRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark them opened/i }));
    expect(screen.getByRole("status").textContent).toMatch(/the cloth lies flat/i);
  });

  it("AtelierOverlockRow picks a pinked finish", () => {
    render(<AtelierOverlockRow />);
    fireEvent.click(screen.getByRole("button", { name: /pinked/i }));
    expect(screen.getByRole("status").textContent).toMatch(/no thread at all/i);
  });

  it("AtelierInterfacingRow picks sew-in interfacing", () => {
    render(<AtelierInterfacingRow />);
    fireEvent.click(screen.getByRole("button", { name: /sew-in/i }));
    expect(screen.getByRole("status").textContent).toMatch(/softer roll/i);
  });

  it("AtelierMonogramRow picks the inside collar", () => {
    render(<AtelierMonogramRow />);
    fireEvent.click(screen.getByRole("button", { name: /inside collar/i }));
    expect(screen.getByRole("status").textContent).toMatch(/laundry day is easier/i);
  });

  it("AtelierBiasBindingRow marks the edges bound", () => {
    render(<AtelierBiasBindingRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark them bound/i }));
    expect(screen.getByRole("status").textContent).toMatch(/nothing to catch a cufflink/i);
  });

  it("AtelierLaceTrimRow picks lace trim", () => {
    render(<AtelierLaceTrimRow />);
    fireEvent.click(screen.getByRole("button", { name: "Lace" }));
    expect(screen.getByRole("status").textContent).toMatch(/scalloped edge/i);
  });

  it("AtelierButtonholeStyleRow picks a bound buttonhole", () => {
    render(<AtelierButtonholeStyleRow />);
    fireEvent.click(screen.getByRole("button", { name: /bound/i }));
    expect(screen.getByRole("status").textContent).toMatch(/welt pocket/i);
  });

  it("AtelierPatternGradeRow grades up a size", () => {
    render(<AtelierPatternGradeRow />);
    fireEvent.click(screen.getByRole("button", { name: /up a size/i }));
    expect(screen.getByRole("status").textContent).toMatch(/ease added at the side seams/i);
  });

  it("AtelierShoulderPadRow picks no shoulder pad", () => {
    render(<AtelierShoulderPadRow />);
    fireEvent.click(screen.getByRole("button", { name: "None" }));
    expect(screen.getByRole("status").textContent).toMatch(/soft Neapolitan shoulder/i);
  });

  it("AtelierCollarRollRow marks the roll checked", () => {
    render(<AtelierCollarRollRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it checked/i }));
    expect(screen.getByRole("status").textContent).toMatch(/hugs and breaks/i);
  });

  it("renders every component to static markup", () => {
    const html = renderToStaticMarkup(
      <>
        <AtelierChalkMarkRow />
        <AtelierThreadMatchRow />
        <AtelierSeamRipRow />
        <AtelierOverlockRow />
        <AtelierInterfacingRow />
        <AtelierMonogramRow />
        <AtelierBiasBindingRow />
        <AtelierLaceTrimRow />
        <AtelierButtonholeStyleRow />
        <AtelierPatternGradeRow />
        <AtelierShoulderPadRow />
        <AtelierCollarRollRow />
      </>
    );
    expect(html).toContain("Chalk marks");
    expect(html).toContain("Thread match");
    expect(html).toContain("Seam ripping");
    expect(html).toContain("Edge finish");
    expect(html).toContain("Interfacing");
    expect(html).toContain("Monogram");
    expect(html).toContain("Bias binding");
    expect(html).toContain("Trim");
    expect(html).toContain("Buttonholes");
    expect(html).toContain("Grading");
    expect(html).toContain("Shoulder pads");
    expect(html).toContain("Collar roll");
  });
});
