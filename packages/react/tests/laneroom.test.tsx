import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { LaneroomBallRow } from "../src/components/laneroom-ball-row";
import { LaneroomBumperRow } from "../src/components/laneroom-bumper-row";
import { LaneroomOilRow } from "../src/components/laneroom-oil-row";
import { LaneroomInsertRow } from "../src/components/laneroom-insert-row";
import { LaneroomSpritzRow } from "../src/components/laneroom-spritz-row";
import { LaneroomDiscoRow } from "../src/components/laneroom-disco-row";
import { LaneroomPinsetterRow } from "../src/components/laneroom-pinsetter-row";
import { LaneroomRampRow } from "../src/components/laneroom-ramp-row";
import { LaneroomBallReturnRow } from "../src/components/laneroom-ball-return-row";
import { LaneroomFoulRow } from "../src/components/laneroom-foul-row";
import { LaneroomTrolleyRow } from "../src/components/laneroom-trolley-row";
import { LaneroomMonitorRow } from "../src/components/laneroom-monitor-row";

describe("LaneroomBallRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LaneroomBallRow />);
    fireEvent.click(screen.getByRole("button", { name: "The 15" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the serious shelf; league hands only.");
  });
});

describe("LaneroomBumperRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LaneroomBumperRow />);
    fireEvent.click(screen.getByRole("button", { name: "Bumpers down" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the full game; the league default.");
  });
});

describe("LaneroomOilRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LaneroomOilRow />);
    fireEvent.click(screen.getByRole("button", { name: "Sport" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the honest one; averages drop twenty pins.");
  });
});

describe("LaneroomInsertRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LaneroomInsertRow />);
    fireEvent.click(screen.getByRole("button", { name: "Urethane" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("firm and quick off the thumb; the hook bowlers pick it.");
  });
});

describe("LaneroomSpritzRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LaneroomSpritzRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them spritzed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Shelf fresh; the next size nine gets a clean pair.");
  });
});

describe("LaneroomDiscoRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LaneroomDiscoRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it spinning" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Spots on the ceiling; Friday is officially cosmic.");
  });
});

describe("LaneroomPinsetterRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LaneroomPinsetterRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it cleared" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Deck clear, sweep arm free; lane 6 takes bookings again.");
  });
});

describe("LaneroomRampRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LaneroomRampRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it out" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Ramp on lane 2; the club's first strike is coming.");
  });
});

describe("LaneroomBallReturnRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LaneroomBallReturnRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them tested" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Every return rolls true; no lane waits on a ball tonight.");
  });
});

describe("LaneroomFoulRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LaneroomFoulRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them tested" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Both ends buzz on cue; the line keeps itself honest.");
  });
});

describe("LaneroomTrolleyRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LaneroomTrolleyRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it out" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Trolley parked by lane 10; the league bags have a home.");
  });
});

describe("LaneroomMonitorRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<LaneroomMonitorRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them woken" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("Every screen lit; every lane on the sheet.");
  });
});

describe("Laneroom batch SSR smoke", () => {
  it("every component renders its title through renderToStaticMarkup", () => {
    expect(renderToStaticMarkup(<LaneroomBallRow />)).toContain("The house balls");
    expect(renderToStaticMarkup(<LaneroomBumperRow />)).toContain("The bumpers");
    expect(renderToStaticMarkup(<LaneroomOilRow />)).toContain("Oil pattern");
    expect(renderToStaticMarkup(<LaneroomInsertRow />)).toContain("Thumb inserts");
    expect(renderToStaticMarkup(<LaneroomSpritzRow />)).toContain("Shoe spritz");
    expect(renderToStaticMarkup(<LaneroomDiscoRow />)).toContain("Glitter ball");
    expect(renderToStaticMarkup(<LaneroomPinsetterRow />)).toContain("Pinsetter");
    expect(renderToStaticMarkup(<LaneroomRampRow />)).toContain("ramp");
    expect(renderToStaticMarkup(<LaneroomBallReturnRow />)).toContain("Ball returns");
    expect(renderToStaticMarkup(<LaneroomFoulRow />)).toContain("Foul buzzers");
    expect(renderToStaticMarkup(<LaneroomTrolleyRow />)).toContain("Ball trolley");
    expect(renderToStaticMarkup(<LaneroomMonitorRow />)).toContain("Monitors");
  });
});
