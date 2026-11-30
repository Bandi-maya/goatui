import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { ButtonmakerDieRow } from "../src/components/buttonmaker-die-row";
import { ButtonmakerPunchRow } from "../src/components/buttonmaker-punch-row";
import { ButtonmakerPinbackRow } from "../src/components/buttonmaker-pinback-row";
import { ButtonmakerEyeletRow } from "../src/components/buttonmaker-eyelet-row";
import { ButtonmakerLeverRow } from "../src/components/buttonmaker-lever-row";
import { ButtonmakerClampRow } from "../src/components/buttonmaker-clamp-row";
import { ButtonmakerTestRow } from "../src/components/buttonmaker-test-row";
import { ButtonmakerViceRow } from "../src/components/buttonmaker-vice-row";
import { ButtonmakerAwningRow } from "../src/components/buttonmaker-awning-row";
import { ButtonmakerVentRow } from "../src/components/buttonmaker-vent-row";
import { ButtonmakerLightboxRow } from "../src/components/buttonmaker-lightbox-row";
import { ButtonmakerSpongeRow } from "../src/components/buttonmaker-sponge-row";

describe("ButtonmakerDieRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ButtonmakerDieRow />);
    fireEvent.click(screen.getByRole("button", { name: "The 38mm" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the club fundraisers ask for it by name.");
  });
});

describe("ButtonmakerPunchRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ButtonmakerPunchRow />);
    fireEvent.click(screen.getByRole("button", { name: "The lever punch" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("a hundred circles an hour without a wobble.");
  });
});

describe("ButtonmakerPinbackRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ButtonmakerPinbackRow />);
    fireEvent.click(screen.getByRole("button", { name: "The child-safe" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the party badges for little ones get these.");
  });
});

describe("ButtonmakerEyeletRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ButtonmakerEyeletRow />);
    fireEvent.click(screen.getByRole("button", { name: "The nickel" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the shop tags take it for the silver look.");
  });
});

describe("ButtonmakerLeverRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ButtonmakerLeverRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it greased" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the lever swings home without a squeak.");
  });
});

describe("ButtonmakerClampRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ButtonmakerClampRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it nipped tight" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the press stays put through the stroke.");
  });
});

describe("ButtonmakerTestRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ButtonmakerTestRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it pressed" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the die is true and the order can run.");
  });
});

describe("ButtonmakerViceRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ButtonmakerViceRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them padded" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the jaws hold firm without a scratch.");
  });
});

describe("ButtonmakerAwningRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ButtonmakerAwningRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it out" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the window stays cool and the colours keep.");
  });
});

describe("ButtonmakerVentRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ButtonmakerVentRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it opened" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the glue smell heads up the flue.");
  });
});

describe("ButtonmakerLightboxRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ButtonmakerLightboxRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it glowing" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("every badge face gets a proper look.");
  });
});

describe("ButtonmakerSpongeRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<ButtonmakerSpongeRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it damped" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the fabric wraps smooth over every shell.");
  });
});

describe("ButtonmakerDieRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<ButtonmakerDieRow />)).toContain("The dies");
  });
});
