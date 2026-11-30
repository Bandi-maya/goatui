import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { GrooveGenreRow } from "../src/components/groove-genre-row";
import { GrooveFormatRow } from "../src/components/groove-format-row";
import { GroovePressingRow } from "../src/components/groove-pressing-row";
import { GrooveConditionGradeRow } from "../src/components/groove-condition-grade-row";
import { GrooveSpeedRow } from "../src/components/groove-speed-row";
import { GrooveInnerSleeveRow } from "../src/components/groove-inner-sleeve-row";
import { GrooveStylusCheckRow } from "../src/components/groove-stylus-check-row";
import { GrooveSpinCleanRow } from "../src/components/groove-spin-clean-row";
import { GrooveListeningPostRow } from "../src/components/groove-listening-post-row";
import { GrooveTradeInRow } from "../src/components/groove-trade-in-row";
import { GrooveWantListRow } from "../src/components/groove-want-list-row";
import { GrooveMatrixEtchRow } from "../src/components/groove-matrix-etch-row";

describe("record shop vinyl counter UI", () => {
  it("GrooveGenreRow picks the jazz rack", () => {
    render(<GrooveGenreRow />);
    fireEvent.click(screen.getByRole("button", { name: /jazz/i }));
    expect(screen.getByRole("status").textContent).toMatch(/Blue Notes/i);
  });

  it("GrooveFormatRow picks the double LP", () => {
    render(<GrooveFormatRow />);
    fireEvent.click(screen.getByRole("button", { name: /double LP/i }));
    expect(screen.getByRole("status").textContent).toMatch(/gatefold/i);
  });

  it("GroovePressingRow picks the reissue", () => {
    render(<GroovePressingRow />);
    fireEvent.click(screen.getByRole("button", { name: /reissue/i }));
    expect(screen.getByRole("status").textContent).toMatch(/quieter vinyl/i);
  });

  it("GrooveConditionGradeRow picks near mint", () => {
    render(<GrooveConditionGradeRow />);
    fireEvent.click(screen.getByRole("button", { name: /near mint/i }));
    expect(screen.getByRole("status").textContent).toMatch(/played twice/i);
  });

  it("GrooveSpeedRow picks forty-five", () => {
    render(<GrooveSpeedRow />);
    fireEvent.click(screen.getByRole("button", { name: /forty-five/i }));
    expect(screen.getByRole("status").textContent).toMatch(/louder cut/i);
  });

  it("GrooveInnerSleeveRow picks the rice sleeve", () => {
    render(<GrooveInnerSleeveRow />);
    fireEvent.click(screen.getByRole("button", { name: "Rice" }));
    expect(screen.getByRole("status").textContent).toMatch(/archival/i);
  });

  it("GrooveStylusCheckRow marks the stylus checked", () => {
    render(<GrooveStylusCheckRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it checked/i }));
    expect(screen.getByRole("status").textContent).toMatch(/clean and true/i);
  });

  it("GrooveSpinCleanRow marks the record cleaned", () => {
    render(<GrooveSpinCleanRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it cleaned/i }));
    expect(screen.getByRole("status").textContent).toMatch(/plays a grade better/i);
  });

  it("GrooveListeningPostRow marks side A tested", () => {
    render(<GrooveListeningPostRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it tested/i }));
    expect(screen.getByRole("status").textContent).toMatch(/plays clean/i);
  });

  it("GrooveTradeInRow marks the crate valued", () => {
    render(<GrooveTradeInRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it valued/i }));
    expect(screen.getByRole("status").textContent).toMatch(/part exchange/i);
  });

  it("GrooveWantListRow marks it listed", () => {
    render(<GrooveWantListRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it listed/i }));
    expect(screen.getByRole("status").textContent).toMatch(/goes on top/i);
  });

  it("GrooveMatrixEtchRow marks the etchings read", () => {
    render(<GrooveMatrixEtchRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark them read/i }));
    expect(screen.getByRole("status").textContent).toMatch(/first stamper/i);
  });

  it("renders every component to static markup", () => {
    const html = renderToStaticMarkup(
      <>
        <GrooveGenreRow />
        <GrooveFormatRow />
        <GroovePressingRow />
        <GrooveConditionGradeRow />
        <GrooveSpeedRow />
        <GrooveInnerSleeveRow />
        <GrooveStylusCheckRow />
        <GrooveSpinCleanRow />
        <GrooveListeningPostRow />
        <GrooveTradeInRow />
        <GrooveWantListRow />
        <GrooveMatrixEtchRow />
      </>
    );
    expect(html).toContain("The racks");
    expect(html).toContain("Format");
    expect(html).toContain("Pressing");
    expect(html).toContain("Condition");
    expect(html).toContain("Speed");
    expect(html).toContain("Inner sleeve");
    expect(html).toContain("Stylus check");
    expect(html).toContain("Spin clean");
    expect(html).toContain("Listening post");
    expect(html).toContain("Trade-in");
    expect(html).toContain("Want list");
    expect(html).toContain("Matrix etchings");
  });
});
