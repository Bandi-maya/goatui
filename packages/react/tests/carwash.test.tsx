import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { CarwashSnowfoamRow } from "../src/components/carwash-snowfoam-row";
import { CarwashChamoisRow } from "../src/components/carwash-chamois-row";
import { CarwashNozzleRow } from "../src/components/carwash-nozzle-row";
import { CarwashFreshenerRow } from "../src/components/carwash-freshener-row";
import { CarwashSudsRow } from "../src/components/carwash-suds-row";
import { CarwashLanceRow } from "../src/components/carwash-lance-row";
import { CarwashSiltRow } from "../src/components/carwash-silt-row";
import { CarwashInterceptorRow } from "../src/components/carwash-interceptor-row";
import { CarwashCarnaubaRow } from "../src/components/carwash-carnauba-row";
import { CarwashJambRow } from "../src/components/carwash-jamb-row";
import { CarwashHooverRow } from "../src/components/carwash-hoover-row";
import { CarwashTonneauRow } from "../src/components/carwash-tonneau-row";

describe("CarwashSnowfoamRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CarwashSnowfoamRow />);
    fireEvent.click(screen.getByRole("button", { name: "The melon one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it smells like summer on the forecourt");
  });
});

describe("CarwashChamoisRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CarwashChamoisRow />);
    fireEvent.click(screen.getByRole("button", { name: "The waffle one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the big roofs finish in one pass");
  });
});

describe("CarwashNozzleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CarwashNozzleRow />);
    fireEvent.click(screen.getByRole("button", { name: "The 25 degree one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("it shifts the winter film");
  });
});

describe("CarwashFreshenerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CarwashFreshenerRow />);
    fireEvent.click(screen.getByRole("button", { name: "The cedar one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the school-run cars like it");
  });
});

describe("CarwashSudsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CarwashSudsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them mixed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the suds stand thick and slick");
  });
});

describe("CarwashLanceRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CarwashLanceRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it cleared" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the jet holds its shape tomorrow");
  });
});

describe("CarwashSiltRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CarwashSiltRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it emptied" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the run-off slips away without a smell");
  });
});

describe("CarwashInterceptorRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CarwashInterceptorRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it checked" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("below the red line");
  });
});

describe("CarwashCarnaubaRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CarwashCarnaubaRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it beading" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("throws the water off in pearls");
  });
});

describe("CarwashJambRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CarwashJambRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them dried" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("not a drip shows when the doors open");
  });
});

describe("CarwashHooverRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CarwashHooverRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it bagged" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the suction pulls like new");
  });
});

describe("CarwashTonneauRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<CarwashTonneauRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it reproofed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("sheds the shower like a ducks back");
  });
});

describe("CarwashSnowfoamRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<CarwashSnowfoamRow />)).toContain("The snow foam");
  });
});
