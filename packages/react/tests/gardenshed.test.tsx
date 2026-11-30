import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";

import { GardenshedDibberRow } from "../src/components/gardenshed-dibber-row";
import { GardenshedSecateursRow } from "../src/components/gardenshed-secateurs-row";
import { GardenshedClochesRow } from "../src/components/gardenshed-cloches-row";
import { GardenshedCanesRow } from "../src/components/gardenshed-canes-row";
import { GardenshedWhetstoneRow } from "../src/components/gardenshed-whetstone-row";
import { GardenshedKettleRow } from "../src/components/gardenshed-kettle-row";
import { GardenshedDeckchairRow } from "../src/components/gardenshed-deckchair-row";
import { GardenshedNotebookRow } from "../src/components/gardenshed-notebook-row";
import { GardenshedThermometerRow } from "../src/components/gardenshed-thermometer-row";
import { GardenshedPencilRow } from "../src/components/gardenshed-pencil-row";
import { GardenshedWeedsRow } from "../src/components/gardenshed-weeds-row";
import { GardenshedDahliasRow } from "../src/components/gardenshed-dahlia-row";

describe("GardenshedDibberRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GardenshedDibberRow />);
    fireEvent.click(screen.getByRole("button", { name: "The antler one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("smooth from years of hands");
  });
});

describe("GardenshedSecateursRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GardenshedSecateursRow />);
    fireEvent.click(screen.getByRole("button", { name: "The anvil pair" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("takes the hard old wood");
  });
});

describe("GardenshedClochesRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GardenshedClochesRow />);
    fireEvent.click(screen.getByRole("button", { name: "The low one" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("snug over the early rows");
  });
});

describe("GardenshedCanesRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GardenshedCanesRow />);
    fireEvent.click(screen.getByRole("button", { name: "The bent ones" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("arch over the bushes");
  });
});

describe("GardenshedWhetstoneRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GardenshedWhetstoneRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it wetted" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("dark and ready");
  });
});

describe("GardenshedKettleRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GardenshedKettleRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it on" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("singing by the first break");
  });
});

describe("GardenshedDeckchairRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GardenshedDeckchairRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it opened" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("the warm wall");
  });
});

describe("GardenshedNotebookRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GardenshedNotebookRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it updated" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("thank this year's");
  });
});

describe("GardenshedThermometerRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GardenshedThermometerRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it reset" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("tonight's reading");
  });
});

describe("GardenshedPencilRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GardenshedPencilRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark it sharpened" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("fine on damp card");
  });
});

describe("GardenshedWeedsRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GardenshedWeedsRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them pulled" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("clean between the plants");
  });
});

describe("GardenshedDahliasRow", () => {
  it("updates the visible state on interaction", () => {
    const { container } = render(<GardenshedDahliasRow />);
    fireEvent.click(screen.getByRole("button", { name: "Mark them up" }));
    expect(container.querySelector("[role='status']")?.textContent).toContain("upside down under the shelf");
  });
});

describe("GardenshedDibberRow SSR", () => {
  it("renders to static markup", () => {
    expect(renderToStaticMarkup(<GardenshedDibberRow />)).toContain("The dibbers");
  });
});
