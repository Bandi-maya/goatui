import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { TrophyshopCupRow } from "../src/components/trophyshop-cup-row";
import { TrophyshopShieldRow } from "../src/components/trophyshop-shield-row";
import { TrophyshopRosetteRow } from "../src/components/trophyshop-rosette-row";
import { TrophyshopFigureRow } from "../src/components/trophyshop-figure-row";
import { TrophyshopBrassRow } from "../src/components/trophyshop-brass-row";
import { TrophyshopCabinetRow } from "../src/components/trophyshop-cabinet-row";
import { TrophyshopFeltRow } from "../src/components/trophyshop-felt-row";
import { TrophyshopWindowRow } from "../src/components/trophyshop-window-row";
import { TrophyshopPadRow } from "../src/components/trophyshop-pad-row";
import { TrophyshopBulbRow } from "../src/components/trophyshop-bulb-row";
import { TrophyshopMirrorRow } from "../src/components/trophyshop-mirror-row";
import { TrophyshopCentreRow } from "../src/components/trophyshop-centre-row";

describe("TrophyshopCupRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrophyshopCupRow />);
    fireEvent.click(screen.getByRole("button", { name: "The bowl" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the gardening club puts roses in it first.");
  });
});

describe("TrophyshopShieldRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrophyshopShieldRow />);
    fireEvent.click(screen.getByRole("button", { name: "The oak" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the angling club's names go back to the sixties.");
  });
});

describe("TrophyshopRosetteRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrophyshopRosetteRow />);
    fireEvent.click(screen.getByRole("button", { name: "The second" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the shows order it by the dozen.");
  });
});

describe("TrophyshopFigureRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrophyshopFigureRow />);
    fireEvent.click(screen.getByRole("button", { name: "The dancer" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the dance schools buy them by the tray.");
  });
});

describe("TrophyshopBrassRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrophyshopBrassRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them buffed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the brasses wink at the street again.");
  });
});

describe("TrophyshopCabinetRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrophyshopCabinetRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it dusted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the glass is clear for the day's browsers.");
  });
});

describe("TrophyshopFeltRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrophyshopFeltRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them fitted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every base sits soft on the shelf.");
  });
});

describe("TrophyshopWindowRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrophyshopWindowRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it dressed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the window tells the season at a glance.");
  });
});

describe("TrophyshopPadRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrophyshopPadRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them brushed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the velvet catches the light evenly.");
  });
});

describe("TrophyshopBulbRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrophyshopBulbRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every shelf is lit for the evening shoppers.");
  });
});

describe("TrophyshopMirrorRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrophyshopMirrorRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them gleaming" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the mirrors vanish behind the silver.");
  });
});

describe("TrophyshopCentreRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<TrophyshopCentreRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it rotated" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a fresh cup holds the counter's centre.");
  });
});

describe("TrophyshopCupRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<TrophyshopCupRow />)).toContain("cups");
  });
});
