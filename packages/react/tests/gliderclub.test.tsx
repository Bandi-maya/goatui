import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { GliderclubThermalRow } from "../src/components/gliderclub-thermal-row";
import { GliderclubTugRow } from "../src/components/gliderclub-tug-row";
import { GliderclubRunwayRow } from "../src/components/gliderclub-runway-row";
import { GliderclubCadetRow } from "../src/components/gliderclub-cadet-row";
import { GliderclubWinchRow } from "../src/components/gliderclub-winch-row";
import { GliderclubWindsockRow } from "../src/components/gliderclub-windsock-row";
import { GliderclubBallastRow } from "../src/components/gliderclub-ballast-row";
import { GliderclubParachuteRow } from "../src/components/gliderclub-parachute-row";
import { GliderclubHangarRow } from "../src/components/gliderclub-hangar-row";
import { GliderclubWeaklinkRow } from "../src/components/gliderclub-weaklink-row";
import { GliderclubPitotRow } from "../src/components/gliderclub-pitot-row";
import { GliderclubCaravanRow } from "../src/components/gliderclub-caravan-row";

describe("GliderclubThermalRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GliderclubThermalRow />);
    fireEvent.click(screen.getByRole("button", { name: "The quarry one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("rough on the edges");
  });
});

describe("GliderclubTugRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GliderclubTugRow />);
    fireEvent.click(screen.getByRole("button", { name: "The new one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("everybody wants a turn");
  });
});

describe("GliderclubRunwayRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GliderclubRunwayRow />);
    fireEvent.click(screen.getByRole("button", { name: "The 36 one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the hedges come up fast");
  });
});

describe("GliderclubCadetRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GliderclubCadetRow />);
    fireEvent.click(screen.getByRole("button", { name: "The birthday one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the cake is in the caravan");
  });
});

describe("GliderclubWinchRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GliderclubWinchRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it warmed through" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the drum turns free and steady");
  });
});

describe("GliderclubWindsockRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GliderclubWindsockRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it hoisted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the sock streams for everyone to read");
  });
});

describe("GliderclubBallastRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GliderclubBallastRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it weighed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every block matches its painted number");
  });
});

describe("GliderclubParachuteRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GliderclubParachuteRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them aired" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the locker smells of fresh canvas");
  });
});

describe("GliderclubHangarRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GliderclubHangarRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them rolled back" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the morning light reaches the back row");
  });
});

describe("GliderclubWeaklinkRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GliderclubWeaklinkRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them counted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the tin holds a full day's worth");
  });
});

describe("GliderclubPitotRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GliderclubPitotRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them off" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the peg holds one bright cover per glider");
  });
});

describe("GliderclubCaravanRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GliderclubCaravanRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it opened up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the kettle is on and the log is out");
  });
});

describe("GliderclubThermalRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<GliderclubThermalRow />)).toContain("The thermals");
  });
});
