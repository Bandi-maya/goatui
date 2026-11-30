import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { CakeFlavourRow } from "../src/components/cake-flavour-row";
import { CakeTierCountRow } from "../src/components/cake-tier-count-row";
import { CakeTastingBoxRow } from "../src/components/cake-tasting-box-row";
import { CakeSketchSignOffRow } from "../src/components/cake-sketch-sign-off-row";
import { CakeDummyTierRow } from "../src/components/cake-dummy-tier-row";
import { CakeCuttingServiceRow } from "../src/components/cake-cutting-service-row";
import { CakeFinishRow } from "../src/components/cake-finish-row";
import { CakeAnniversaryTierRow } from "../src/components/cake-anniversary-tier-row";
import { CakeSmashCakeRow } from "../src/components/cake-smash-cake-row";
import { CakeThemeMatchRow } from "../src/components/cake-theme-match-row";
import { CakeCupcakeTowerRow } from "../src/components/cake-cupcake-tower-row";
import { CakeNumberShapeRow } from "../src/components/cake-number-shape-row";

describe("bakery and cake order UI", () => {
  it("CakeFlavourRow picks a filling", () => {
    render(<CakeFlavourRow />);
    fireEvent.click(screen.getByRole("button", { name: /raspberry jam/i }));
    expect(screen.getByRole("status").textContent).toMatch(/raspberry jam filling/i);
  });

  it("CakeTierCountRow adds a tier", () => {
    render(<CakeTierCountRow />);
    fireEvent.click(screen.getByRole("button", { name: /more tiers/i }));
    expect(screen.getByRole("status").textContent).toMatch(/knee-high/i);
  });

  it("CakeTastingBoxRow books the box", () => {
    render(<CakeTastingBoxRow />);
    fireEvent.click(screen.getByRole("button", { name: /book the friday box/i }));
    expect(screen.getByRole("status").textContent).toMatch(/see you friday/i);
  });

  it("CakeSketchSignOffRow approves the sketch", () => {
    render(<CakeSketchSignOffRow />);
    fireEvent.click(screen.getByRole("button", { name: /approve the sketch/i }));
    expect(screen.getByRole("status").textContent).toMatch(/baking starts tuesday/i);
  });

  it("CakeDummyTierRow adds a dummy tier", () => {
    render(<CakeDummyTierRow />);
    fireEvent.click(screen.getByRole("button", { name: /add a dummy tier/i }));
    expect(screen.getByRole("status").textContent).toMatch(/iced to match/i);
  });

  it("CakeCuttingServiceRow books the cutting", () => {
    render(<CakeCuttingServiceRow />);
    fireEvent.click(screen.getByRole("button", { name: /book the cutting/i }));
    expect(screen.getByRole("status").textContent).toMatch(/after the speeches/i);
  });

  it("CakeFinishRow picks fondant", () => {
    render(<CakeFinishRow />);
    fireEvent.click(screen.getByRole("button", { name: /fondant/i }));
    expect(screen.getByRole("status").textContent).toMatch(/sharp-edged/i);
  });

  it("CakeAnniversaryTierRow keeps the top tier", () => {
    render(<CakeAnniversaryTierRow />);
    fireEvent.click(screen.getByRole("button", { name: /keep the top tier/i }));
    expect(screen.getByRole("status").textContent).toMatch(/freezer/i);
  });

  it("CakeSmashCakeRow adds the mini", () => {
    render(<CakeSmashCakeRow />);
    fireEvent.click(screen.getByRole("button", { name: /add the smash cake/i }));
    expect(screen.getByRole("status").textContent).toMatch(/camera-ready/i);
  });

  it("CakeThemeMatchRow sends the invite", () => {
    render(<CakeThemeMatchRow />);
    fireEvent.click(screen.getByRole("button", { name: /send the invite/i }));
    expect(screen.getByRole("status").textContent).toMatch(/sage green/i);
  });

  it("CakeCupcakeTowerRow switches to cupcakes", () => {
    render(<CakeCupcakeTowerRow />);
    fireEvent.click(screen.getByRole("button", { name: /make it cupcakes/i }));
    expect(screen.getByRole("status").textContent).toMatch(/cutting cake/i);
  });

  it("CakeNumberShapeRow picks letters", () => {
    render(<CakeNumberShapeRow />);
    fireEvent.click(screen.getByRole("button", { name: /letters/i }));
    expect(screen.getByRole("status").textContent).toMatch(/spell a name/i);
  });

  it("all twelve render from props on the server", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        React.Fragment,
        null,
        React.createElement(CakeFlavourRow),
        React.createElement(CakeTierCountRow),
        React.createElement(CakeTastingBoxRow),
        React.createElement(CakeSketchSignOffRow),
        React.createElement(CakeDummyTierRow),
        React.createElement(CakeCuttingServiceRow),
        React.createElement(CakeFinishRow),
        React.createElement(CakeAnniversaryTierRow),
        React.createElement(CakeSmashCakeRow),
        React.createElement(CakeThemeMatchRow),
        React.createElement(CakeCupcakeTowerRow),
        React.createElement(CakeNumberShapeRow)
      )
    );
    expect(html).toMatch(/Flavour and filling/);
    expect(html).toMatch(/Tiers/);
    expect(html).toMatch(/tasting box/);
    expect(html).toMatch(/sketch/i);
    expect(html).toMatch(/dummy tier/i);
    expect(html).toMatch(/Cutting and plating/);
    expect(html).toMatch(/Buttercream/);
    expect(html).toMatch(/anniversary tier/i);
    expect(html).toMatch(/smash cake/i);
    expect(html).toMatch(/Match the theme/);
    expect(html).toMatch(/cupcake tower/i);
    expect(html).toMatch(/Shaped sponges/);
  });
});
