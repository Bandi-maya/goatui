import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { AquariumPropRow } from "../src/components/aquarium-prop-row";
import { AquariumPuppetRow } from "../src/components/aquarium-puppet-row";
import { AquariumPeriscopeRow } from "../src/components/aquarium-periscope-row";
import { AquariumTongsRow } from "../src/components/aquarium-tongs-row";
import { AquariumWadersRow } from "../src/components/aquarium-waders-row";
import { AquariumHoseRow } from "../src/components/aquarium-hose-row";
import { AquariumMicroscopeRow } from "../src/components/aquarium-microscope-row";
import { AquariumWhaleRow } from "../src/components/aquarium-whale-row";
import { AquariumCoralRow } from "../src/components/aquarium-coral-row";
import { AquariumCaddyRow } from "../src/components/aquarium-caddy-row";
import { AquariumLadleRow } from "../src/components/aquarium-ladle-row";
import { AquariumBasterRow } from "../src/components/aquarium-baster-row";

describe("AquariumPropRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<AquariumPropRow />);
    fireEvent.click(screen.getByRole("button", { name: "The whale tooth" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("heavier than anyone expects.");
  });
});

describe("AquariumPuppetRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<AquariumPuppetRow />);
    fireEvent.click(screen.getByRole("button", { name: "The ray" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it flaps when it is happy.");
  });
});

describe("AquariumPeriscopeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<AquariumPeriscopeRow />);
    fireEvent.click(screen.getByRole("button", { name: "The shark tank" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("worth the queue at weekends.");
  });
});

describe("AquariumTongsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<AquariumTongsRow />);
    fireEvent.click(screen.getByRole("button", { name: "The curved ones" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("they get around the rocks.");
  });
});

describe("AquariumWadersRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<AquariumWadersRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them hung" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("tomorrow's presenter gets dry feet.");
  });
});

describe("AquariumHoseRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<AquariumHoseRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it coiled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("no tripping on the way to the tills.");
  });
});

describe("AquariumMicroscopeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<AquariumMicroscopeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it set up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("today's drop is already wiggling.");
  });
});

describe("AquariumWhaleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<AquariumWhaleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the whales sing on cue.");
  });
});

describe("AquariumCoralRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<AquariumCoralRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it covered" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the frags stay wet for tomorrow.");
  });
});

describe("AquariumCaddyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<AquariumCaddyRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it stocked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every portion pot is full.");
  });
});

describe("AquariumLadleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<AquariumLadleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it hung" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the ray feed starts on time.");
  });
});

describe("AquariumBasterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<AquariumBasterRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it rinsed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("no yesterday's lunch in the next squirt.");
  });
});

describe("AquariumPropRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<AquariumPropRow />)).toContain("talk props");
  });
});
