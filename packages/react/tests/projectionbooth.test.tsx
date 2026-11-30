import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { ProjectionboothReelRow } from "../src/components/projectionbooth-reel-row";
import { ProjectionboothApertureRow } from "../src/components/projectionbooth-aperture-row";
import { ProjectionboothLeaderRow } from "../src/components/projectionbooth-leader-row";
import { ProjectionboothCanRow } from "../src/components/projectionbooth-can-row";
import { ProjectionboothCueRow } from "../src/components/projectionbooth-cue-row";
import { ProjectionboothDowserRow } from "../src/components/projectionbooth-dowser-row";
import { ProjectionboothMaskingRow } from "../src/components/projectionbooth-masking-row";
import { ProjectionboothPortholeRow } from "../src/components/projectionbooth-porthole-row";
import { ProjectionboothDimmerRow } from "../src/components/projectionbooth-dimmer-row";
import { ProjectionboothSplicerRow } from "../src/components/projectionbooth-splicer-row";
import { ProjectionboothRewindRow } from "../src/components/projectionbooth-rewind-row";
import { ProjectionboothFanRow } from "../src/components/projectionbooth-fan-row";

describe("ProjectionboothReelRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ProjectionboothReelRow />);
    fireEvent.click(screen.getByRole("button", { name: "Reel two" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("standing by on the second deck.");
  });
});

describe("ProjectionboothApertureRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ProjectionboothApertureRow />);
    fireEvent.click(screen.getByRole("button", { name: "The scope" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the masking tabs come in to meet it.");
  });
});

describe("ProjectionboothLeaderRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ProjectionboothLeaderRow />);
    fireEvent.click(screen.getByRole("button", { name: "The birthday snipe" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a name in lights before the film.");
  });
});

describe("ProjectionboothCanRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ProjectionboothCanRow />);
    fireEvent.click(screen.getByRole("button", { name: "The advert can" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the curry house one is ancient.");
  });
});

describe("ProjectionboothCueRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ProjectionboothCueRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the changeover will land clean.");
  });
});

describe("ProjectionboothDowserRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ProjectionboothDowserRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the light cuts clean between reels.");
  });
});

describe("ProjectionboothMaskingRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ProjectionboothMaskingRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them set" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the picture fills the screen edge to edge.");
  });
});

describe("ProjectionboothPortholeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ProjectionboothPortholeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it polished" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("nothing in the way.");
  });
});

describe("ProjectionboothDimmerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ProjectionboothDimmerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it tested" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the lights fall to half and then to dark on cue.");
  });
});

describe("ProjectionboothSplicerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ProjectionboothSplicerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it cleaned" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("today's splices will hold through the projector.");
  });
});

describe("ProjectionboothRewindRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ProjectionboothRewindRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them rewound" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("tomorrow's reels are laced and ready.");
  });
});

describe("ProjectionboothFanRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ProjectionboothFanRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it humming" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the lamp house stays cool through both shows.");
  });
});

describe("ProjectionboothReelRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<ProjectionboothReelRow />)).toContain("reels");
  });
});
