import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { TankPHReadingRow } from "../src/components/tank-ph-reading-row";
import { TankWaterChangeRow } from "../src/components/tank-water-change-row";
import { TankFilterMediaRow } from "../src/components/tank-filter-media-row";
import { TankPlantTrimRow } from "../src/components/tank-plant-trim-row";
import { TankHeaterWattageRow } from "../src/components/tank-heater-wattage-row";
import { TankAlgaeScrapeRow } from "../src/components/tank-algae-scrape-row";
import { TankDripAcclimatiseRow } from "../src/components/tank-drip-acclimatise-row";
import { TankCO2BubbleRow } from "../src/components/tank-co2-bubble-row";
import { TankTestKitChoiceRow } from "../src/components/tank-test-kit-choice-row";
import { TankHardscapeRow } from "../src/components/tank-hardscape-row";
import { TankStandLevelRow } from "../src/components/tank-stand-level-row";
import { TankBackgroundFoilRow } from "../src/components/tank-background-foil-row";

describe("aquarium and fish tank care UI", () => {
  it("TankPHReadingRow logs a test", () => {
    render(<TankPHReadingRow />);
    fireEvent.click(screen.getByRole("button", { name: /log today's test/i }));
    expect(screen.getByRole("status").textContent).toMatch(/trend line/i);
  });

  it("TankWaterChangeRow marks the change done", () => {
    render(<TankWaterChangeRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it done/i }));
    expect(screen.getByRole("status").textContent).toMatch(/bucket away/i);
  });

  it("TankFilterMediaRow picks carbon", () => {
    render(<TankFilterMediaRow />);
    fireEvent.click(screen.getByRole("button", { name: "Carbon" }));
    expect(screen.getByRole("status").textContent).toMatch(/swap monthly/i);
  });

  it("TankPlantTrimRow picks fortnightly", () => {
    render(<TankPlantTrimRow />);
    fireEvent.click(screen.getByRole("button", { name: "Fortnightly" }));
    expect(screen.getByRole("status").textContent).toMatch(/stems stay bushy/i);
  });

  it("TankHeaterWattageRow picks 200 W", () => {
    render(<TankHeaterWattageRow />);
    fireEvent.click(screen.getByRole("button", { name: "200 W" }));
    expect(screen.getByRole("status").textContent).toMatch(/one at each end/i);
  });

  it("TankAlgaeScrapeRow marks the scrape", () => {
    render(<TankAlgaeScrapeRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it scraped/i }));
    expect(screen.getByRole("status").textContent).toMatch(/front glass clear/i);
  });

  it("TankDripAcclimatiseRow starts the drip", () => {
    render(<TankDripAcclimatiseRow />);
    fireEvent.click(screen.getByRole("button", { name: /start the drip/i }));
    expect(screen.getByRole("status").textContent).toMatch(/drop a second/i);
  });

  it("TankCO2BubbleRow picks off at night", () => {
    render(<TankCO2BubbleRow />);
    fireEvent.click(screen.getByRole("button", { name: /off at night/i }));
    expect(screen.getByRole("status").textContent).toMatch(/drop checker stays lime/i);
  });

  it("TankTestKitChoiceRow picks strips", () => {
    render(<TankTestKitChoiceRow />);
    fireEvent.click(screen.getByRole("button", { name: "Strips" }));
    expect(screen.getByRole("status").textContent).toMatch(/quick dip/i);
  });

  it("TankHardscapeRow picks bare bottom", () => {
    render(<TankHardscapeRow />);
    fireEvent.click(screen.getByRole("button", { name: /bare bottom/i }));
    expect(screen.getByRole("status").textContent).toMatch(/breeders' choice/i);
  });

  it("TankStandLevelRow checks the level", () => {
    render(<TankStandLevelRow />);
    fireEvent.click(screen.getByRole("button", { name: /check the level/i }));
    expect(screen.getByRole("status").textContent).toMatch(/within the rating/i);
  });

  it("TankBackgroundFoilRow picks blue", () => {
    render(<TankBackgroundFoilRow />);
    fireEvent.click(screen.getByRole("button", { name: "Blue" }));
    expect(screen.getByRole("status").textContent).toMatch(/shop-tank look/i);
  });

  it("all twelve render from props on the server", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        React.Fragment,
        null,
        React.createElement(TankPHReadingRow),
        React.createElement(TankWaterChangeRow),
        React.createElement(TankFilterMediaRow),
        React.createElement(TankPlantTrimRow),
        React.createElement(TankHeaterWattageRow),
        React.createElement(TankAlgaeScrapeRow),
        React.createElement(TankDripAcclimatiseRow),
        React.createElement(TankCO2BubbleRow),
        React.createElement(TankTestKitChoiceRow),
        React.createElement(TankHardscapeRow),
        React.createElement(TankStandLevelRow),
        React.createElement(TankBackgroundFoilRow)
      )
    );
    expect(html).toMatch(/pH reading/);
    expect(html).toMatch(/Water change/);
    expect(html).toMatch(/Filter media/);
    expect(html).toMatch(/Plant trim/);
    expect(html).toMatch(/Heater wattage/);
    expect(html).toMatch(/Algae scrape/);
    expect(html).toMatch(/New arrivals/);
    expect(html).toMatch(/CO2/);
    expect(html).toMatch(/Test kit/);
    expect(html).toMatch(/Hardscape/);
    expect(html).toMatch(/The stand/);
    expect(html).toMatch(/Background/);
  });
});
