import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import { SproutGerminationRow } from "../src/components/sprout-germination-row";
import { SproutHardeningOffRow } from "../src/components/sprout-hardening-off-row";
import { SproutSoilMixRow } from "../src/components/sprout-soil-mix-row";
import { SproutDampingOffRow } from "../src/components/sprout-damping-off-row";
import { SproutLabelRow } from "../src/components/sprout-label-row";
import { SproutWateringRow } from "../src/components/sprout-watering-row";
import { SproutGrowLightRow } from "../src/components/sprout-grow-light-row";
import { SproutFrostDateRow } from "../src/components/sprout-frost-date-row";
import { SproutVentRow } from "../src/components/sprout-vent-row";
import { SproutSlugPatrolRow } from "../src/components/sprout-slug-patrol-row";
import { SproutPinchOutRow } from "../src/components/sprout-pinch-out-row";
import { SproutSuccessionSowRow } from "../src/components/sprout-succession-sow-row";

describe("greenhouse and seedling nursery UI", () => {
  it("SproutGerminationRow picks lettuce", () => {
    render(<SproutGerminationRow />);
    fireEvent.click(screen.getByRole("button", { name: "Lettuce" }));
    expect(screen.getByRole("status").textContent).toMatch(/no bottom heat/i);
  });

  it("SproutHardeningOffRow starts hardening", () => {
    render(<SproutHardeningOffRow />);
    fireEvent.click(screen.getByRole("button", { name: /start hardening/i }));
    expect(screen.getByRole("status").textContent).toMatch(/day one done/i);
  });

  it("SproutSoilMixRow picks John Innes", () => {
    render(<SproutSoilMixRow />);
    fireEvent.click(screen.getByRole("button", { name: /john innes/i }));
    expect(screen.getByRole("status").textContent).toMatch(/loam-based/i);
  });

  it("SproutDampingOffRow marks the check", () => {
    render(<SproutDampingOffRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark it checked/i }));
    expect(screen.getByRole("status").textContent).toMatch(/no collapsed stems/i);
  });

  it("SproutLabelRow marks the trays labelled", () => {
    render(<SproutLabelRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark them labelled/i }));
    expect(screen.getByRole("status").textContent).toMatch(/May-you thanks March-you/i);
  });

  it("SproutWateringRow picks fine rose", () => {
    render(<SproutWateringRow />);
    fireEvent.click(screen.getByRole("button", { name: /fine rose/i }));
    expect(screen.getByRole("status").textContent).toMatch(/no flattening/i);
  });

  it("SproutGrowLightRow picks 15 cm", () => {
    render(<SproutGrowLightRow />);
    fireEvent.click(screen.getByRole("button", { name: "15 cm" }));
    expect(screen.getByRole("status").textContent).toMatch(/every few days/i);
  });

  it("SproutFrostDateRow puts it on the calendar", () => {
    render(<SproutFrostDateRow />);
    fireEvent.click(screen.getByRole("button", { name: /put it on the calendar/i }));
    expect(screen.getByRole("status").textContent).toMatch(/fleece/i);
  });

  it("SproutVentRow opens the vent", () => {
    render(<SproutVentRow />);
    fireEvent.click(screen.getByRole("button", { name: /open the vent/i }));
    expect(screen.getByRole("status").textContent).toMatch(/stocky, not drawn/i);
  });

  it("SproutSlugPatrolRow marks the patrol", () => {
    render(<SproutSlugPatrolRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark the patrol/i }));
    expect(screen.getByRole("status").textContent).toMatch(/12 in the bucket/i);
  });

  it("SproutPinchOutRow marks them pinched", () => {
    render(<SproutPinchOutRow />);
    fireEvent.click(screen.getByRole("button", { name: /mark them pinched/i }));
    expect(screen.getByRole("status").textContent).toMatch(/trusses get the feed/i);
  });

  it("SproutSuccessionSowRow picks radish", () => {
    render(<SproutSuccessionSowRow />);
    fireEvent.click(screen.getByRole("button", { name: "Radish" }));
    expect(screen.getByRole("status").textContent).toMatch(/next row goes in a fortnight/i);
  });

  it("all twelve render from props on the server", () => {
    const html = renderToStaticMarkup(
      React.createElement(
        React.Fragment,
        null,
        React.createElement(SproutGerminationRow),
        React.createElement(SproutHardeningOffRow),
        React.createElement(SproutSoilMixRow),
        React.createElement(SproutDampingOffRow),
        React.createElement(SproutLabelRow),
        React.createElement(SproutWateringRow),
        React.createElement(SproutGrowLightRow),
        React.createElement(SproutFrostDateRow),
        React.createElement(SproutVentRow),
        React.createElement(SproutSlugPatrolRow),
        React.createElement(SproutPinchOutRow),
        React.createElement(SproutSuccessionSowRow)
      )
    );
    expect(html).toMatch(/Germination/);
    expect(html).toMatch(/Hardening off/);
    expect(html).toMatch(/The mix/);
    expect(html).toMatch(/Damping off check/);
    expect(html).toMatch(/Labels/);
    expect(html).toMatch(/Watering/);
    expect(html).toMatch(/Grow light height/);
    expect(html).toMatch(/Last frost/);
    expect(html).toMatch(/roof vent/i);
    expect(html).toMatch(/Slug patrol/);
    expect(html).toMatch(/Pinching out/);
    expect(html).toMatch(/Succession sowing/);
  });
});
