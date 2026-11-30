import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { CamerarepairRangefinderRow } from "../src/components/camerarepair-rangefinder-row";
import { CamerarepairLeatheretteRow } from "../src/components/camerarepair-leatherette-row";
import { CamerarepairCollimatorRow } from "../src/components/camerarepair-collimator-row";
import { CamerarepairBellowsRow } from "../src/components/camerarepair-bellows-row";
import { CamerarepairLightsealRow } from "../src/components/camerarepair-lightseal-row";
import { CamerarepairSprocketRow } from "../src/components/camerarepair-sprocket-row";
import { CamerarepairMainspringRow } from "../src/components/camerarepair-mainspring-row";
import { CamerarepairEscapementRow } from "../src/components/camerarepair-escapement-row";
import { CamerarepairFungusRow } from "../src/components/camerarepair-fungus-row";
import { CamerarepairDonorRow } from "../src/components/camerarepair-donor-row";
import { CamerarepairSpiralRow } from "../src/components/camerarepair-spiral-row";
import { CamerarepairDarkbagRow } from "../src/components/camerarepair-darkbag-row";

describe("CamerarepairRangefinderRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamerarepairRangefinderRow />);
    fireEvent.click(screen.getByRole("button", { name: "The drifting one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it walks a little every week");
  });
});

describe("CamerarepairLeatheretteRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamerarepairLeatheretteRow />);
    fireEvent.click(screen.getByRole("button", { name: "The oxblood" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it gets compliments at the counter");
  });
});

describe("CamerarepairCollimatorRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamerarepairCollimatorRow />);
    fireEvent.click(screen.getByRole("button", { name: "The close one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the portrait crowd need it bang on");
  });
});

describe("CamerarepairBellowsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamerarepairBellowsRow />);
    fireEvent.click(screen.getByRole("button", { name: "The bag one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the wide-angle jobs want the give");
  });
});

describe("CamerarepairLightsealRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamerarepairLightsealRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them picked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("bare and ready for the new strip");
  });
});

describe("CamerarepairSprocketRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamerarepairSprocketRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them whole" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("stands after the practice film");
  });
});

describe("CamerarepairMainspringRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamerarepairMainspringRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it fresh" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("snaps home with intent");
  });
});

describe("CamerarepairEscapementRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamerarepairEscapementRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it freed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a full honest second");
  });
});

describe("CamerarepairFungusRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamerarepairFungusRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it cleared" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("clean across the whole circle");
  });
});

describe("CamerarepairDonorRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamerarepairDonorRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it stripped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the good parts wait in the eggbox");
  });
});

describe("CamerarepairSpiralRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamerarepairSpiralRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it fed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("runs to the core without a fight");
  });
});

describe("CamerarepairDarkbagRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CamerarepairDarkbagRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it aired" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the sleeves stay sweet for the next roll");
  });
});

describe("CamerarepairRangefinderRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<CamerarepairRangefinderRow />)).toContain("The rangefinder jobs");
  });
});
