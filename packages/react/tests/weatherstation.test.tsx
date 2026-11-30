import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { WeatherstationVaneRow } from "../src/components/weatherstation-vane-row";
import { WeatherstationCloudwheelRow } from "../src/components/weatherstation-cloudwheel-row";
import { WeatherstationSnowglobeRow } from "../src/components/weatherstation-snowglobe-row";
import { WeatherstationSatelliteRow } from "../src/components/weatherstation-satellite-row";
import { WeatherstationSunshineRow } from "../src/components/weatherstation-sunshine-row";
import { WeatherstationBarographRow } from "../src/components/weatherstation-barograph-row";
import { WeatherstationRainfallRow } from "../src/components/weatherstation-rainfall-row";
import { WeatherstationStevensonRow } from "../src/components/weatherstation-stevenson-row";
import { WeatherstationWebcamRow } from "../src/components/weatherstation-webcam-row";
import { WeatherstationLogbookRow } from "../src/components/weatherstation-logbook-row";
import { WeatherstationIsobarRow } from "../src/components/weatherstation-isobar-row";
import { WeatherstationLightningRow } from "../src/components/weatherstation-lightning-row";

describe("WeatherstationVaneRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeatherstationVaneRow />);
    fireEvent.click(screen.getByRole("button", { name: "The westerly" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("macs on the rail");
  });
});

describe("WeatherstationCloudwheelRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeatherstationCloudwheelRow />);
    fireEvent.click(screen.getByRole("button", { name: "The nimbus" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the rain carrier");
  });
});

describe("WeatherstationSnowglobeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeatherstationSnowglobeRow />);
    fireEvent.click(screen.getByRole("button", { name: "The igloo one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("tiny penguin inside");
  });
});

describe("WeatherstationSatelliteRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeatherstationSatelliteRow />);
    fireEvent.click(screen.getByRole("button", { name: "The evening pass" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("cameras out");
  });
});

describe("WeatherstationSunshineRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeatherstationSunshineRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark the card changed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("ready to burn today's trace");
  });
});

describe("WeatherstationBarographRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeatherstationBarographRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark the chart fresh" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the pen sits on the Monday line");
  });
});

describe("WeatherstationRainfallRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeatherstationRainfallRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it read" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the morning's number is in the book");
  });
});

describe("WeatherstationStevensonRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeatherstationStevensonRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the white screen sits square on the lawn");
  });
});

describe("WeatherstationWebcamRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeatherstationWebcamRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it wiped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the bay view is crisp for the website");
  });
});

describe("WeatherstationLogbookRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeatherstationLogbookRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it written up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("today's page is neat and complete");
  });
});

describe("WeatherstationIsobarRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeatherstationIsobarRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it pinned up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the isobars curve over the Atlantic");
  });
});

describe("WeatherstationLightningRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<WeatherstationLightningRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it noted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the counter ticks quiet again");
  });
});

describe("WeatherstationVaneRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<WeatherstationVaneRow />)).toContain("The wind vane");
  });
});
