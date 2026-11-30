import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { CounterCutTypeRow } from "../src/components/counter-cut-type-row";
import { CounterMinceFatRow } from "../src/components/counter-mince-fat-row";
import { CounterBoneRow } from "../src/components/counter-bone-row";
import { CounterPinBoneRow } from "../src/components/counter-pin-bone-row";
import { CounterLiveShellfishRow } from "../src/components/counter-live-shellfish-row";
import { CounterCatchDayRow } from "../src/components/counter-catch-day-row";
import { CounterThicknessRow } from "../src/components/counter-thickness-row";
import { CounterPackSplitRow } from "../src/components/counter-pack-split-row";
import { CounterMarinadeRow } from "../src/components/counter-marinade-row";
import { CounterDryAgeRow } from "../src/components/counter-dry-age-row";
import { CounterOffalShelfRow } from "../src/components/counter-offal-shelf-row";
import { CounterPetMinceRow } from "../src/components/counter-pet-mince-row";

describe("butcher and fishmonger counter order UI", () => {
  it("CounterCutTypeRow picks a cut", () => {
    render(<CounterCutTypeRow />);
    fireEvent.click(screen.getByRole("button", { name: /ribeye/i }));
    expect(screen.getByRole("status").textContent).toMatch(/ribeye: cut fresh/i);
  });

  it("CounterMinceFatRow picks a fat", () => {
    render(<CounterMinceFatRow />);
    fireEvent.click(screen.getByRole("button", { name: "20%" }));
    expect(screen.getByRole("status").textContent).toMatch(/burgers/i);
  });

  it("CounterBoneRow goes bone out", () => {
    render(<CounterBoneRow />);
    fireEvent.click(screen.getByRole("button", { name: /bone out/i }));
    expect(screen.getByRole("status").textContent).toMatch(/easy carving/i);
  });

  it("CounterPinBoneRow takes the fillet as it comes", () => {
    render(<CounterPinBoneRow />);
    fireEvent.click(screen.getByRole("button", { name: /as it comes/i }));
    expect(screen.getByRole("status").textContent).toMatch(/tweezers at home/i);
  });

  it("CounterLiveShellfishRow picks live", () => {
    render(<CounterLiveShellfishRow />);
    fireEvent.click(screen.getByRole("button", { name: "Live" }));
    expect(screen.getByRole("status").textContent).toMatch(/from the tank/i);
  });

  it("CounterCatchDayRow reserves a fillet", () => {
    render(<CounterCatchDayRow />);
    fireEvent.click(screen.getByRole("button", { name: /reserve a fillet/i }));
    expect(screen.getByRole("status").textContent).toMatch(/till closing/i);
  });

  it("CounterThicknessRow picks 4 cm", () => {
    render(<CounterThicknessRow />);
    fireEvent.click(screen.getByRole("button", { name: "4 cm" }));
    expect(screen.getByRole("status").textContent).toMatch(/then the oven/i);
  });

  it("CounterPackSplitRow splits the pack", () => {
    render(<CounterPackSplitRow />);
    fireEvent.click(screen.getByRole("button", { name: /split it/i }));
    expect(screen.getByRole("status").textContent).toMatch(/one for the freezer/i);
  });

  it("CounterMarinadeRow picks piri piri", () => {
    render(<CounterMarinadeRow />);
    fireEvent.click(screen.getByRole("button", { name: /piri piri/i }));
    expect(screen.getByRole("status").textContent).toMatch(/no extra charge/i);
  });

  it("CounterDryAgeRow reserves a rib", () => {
    render(<CounterDryAgeRow />);
    fireEvent.click(screen.getByRole("button", { name: /reserve a rib/i }));
    expect(screen.getByRole("status").textContent).toMatch(/first rib is yours/i);
  });

  it("CounterOffalShelfRow puts liver aside", () => {
    render(<CounterOffalShelfRow />);
    fireEvent.click(screen.getByRole("button", { name: /put liver aside/i }));
    expect(screen.getByRole("status").textContent).toMatch(/your name on it/i);
  });

  it("CounterPetMinceRow adds a block", () => {
    render(<CounterPetMinceRow />);
    fireEvent.click(screen.getByRole("button", { name: /add a block/i }));
    expect(screen.getByRole("status").textContent).toMatch(/keeps a month/i);
  });

  it("all twelve render from props on the server", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        React.Fragment,
        null,
        React.createElement(CounterCutTypeRow),
        React.createElement(CounterMinceFatRow),
        React.createElement(CounterBoneRow),
        React.createElement(CounterPinBoneRow),
        React.createElement(CounterLiveShellfishRow),
        React.createElement(CounterCatchDayRow),
        React.createElement(CounterThicknessRow),
        React.createElement(CounterPackSplitRow),
        React.createElement(CounterMarinadeRow),
        React.createElement(CounterDryAgeRow),
        React.createElement(CounterOffalShelfRow),
        React.createElement(CounterPetMinceRow)
      )
    );
    expect(html).toMatch(/The cut/);
    expect(html).toMatch(/Mince/);
    expect(html).toMatch(/Bone in or out/);
    expect(html).toMatch(/Pin bones/);
    expect(html).toMatch(/Shellfish/);
    expect(html).toMatch(/The catch/);
    expect(html).toMatch(/Thickness/);
    expect(html).toMatch(/The pack/);
    expect(html).toMatch(/Marinade/);
    expect(html).toMatch(/Dry-aged/);
    expect(html).toMatch(/offal shelf/i);
    expect(html).toMatch(/Pet mince/);
  });
});
