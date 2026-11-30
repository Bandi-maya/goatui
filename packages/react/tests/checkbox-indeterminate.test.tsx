import { describe, expect, it, vi } from "vitest";
import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox } from "../src";

describe("Checkbox indeterminate", () => {
  it("exposes mixed state and shows a dash", () => {
    const { container } = render(<Checkbox aria-label="all" indeterminate />);
    const cb = screen.getByRole("checkbox", { name: "all" });
    expect(cb).toHaveAttribute("aria-checked", "mixed");
    expect(cb).toHaveAttribute("data-state", "indeterminate");
    expect(container.querySelector("svg path")?.getAttribute("d")).toBe("M6 12h12");
  });
  it("overrides checked while true and returns to normal after", () => {
    const { rerender } = render(<Checkbox aria-label="x" checked indeterminate />);
    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "mixed");
    rerender(<Checkbox aria-label="x" checked indeterminate={false} />);
    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "true");
  });
  it("still reports a click through onCheckedChange", async () => {
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="y" indeterminate onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(onCheckedChange).toHaveBeenCalledTimes(1);
  });
  it("works as a select-all parent", async () => {
    function Demo() {
      const [sel, setSel] = useState<string[]>(["a"]);
      const all = ["a", "b"];
      return (
        <>
          <Checkbox aria-label="all" indeterminate={sel.length > 0 && sel.length < all.length} checked={sel.length === all.length} onCheckedChange={() => setSel(sel.length === all.length ? [] : all)} />
          <Checkbox aria-label="b" checked={sel.includes("b")} onCheckedChange={() => setSel(sel.includes("b") ? sel.filter((v) => v !== "b") : [...sel, "b"])} />
        </>
      );
    }
    render(<Demo />);
    expect(screen.getByRole("checkbox", { name: "all" })).toHaveAttribute("aria-checked", "mixed");
    await userEvent.click(screen.getByRole("checkbox", { name: "b" }));
    expect(screen.getByRole("checkbox", { name: "all" })).toHaveAttribute("aria-checked", "true");
  });
  it("leaves existing behaviour alone", async () => {
    render(<Checkbox aria-label="plain" />);
    await userEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "true");
  });
});
