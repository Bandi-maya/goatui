import { describe, expect, it, vi } from "vitest";
import { useState } from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Combobox, MultiCombobox, ChipInput, SmartDateInput, MentionTextarea, parseDateQuery } from "../src";

const opts = [
  { value: "a", label: "Apple", group: "Fruit" },
  { value: "b", label: "Banana", group: "Fruit" },
  { value: "c", label: "Carrot", group: "Veg" },
];

describe("Combobox", () => {
  it("filters and picks with keyboard", async () => {
    const onValueChange = vi.fn();
    render(<Combobox options={opts} onValueChange={onValueChange} />);
    const input = screen.getByRole("combobox");
    await userEvent.type(input, "ban");
    expect(screen.getAllByRole("option")).toHaveLength(1);
    await userEvent.keyboard("{Enter}");
    expect(onValueChange).toHaveBeenCalledWith("b");
    expect(input).toHaveValue("Banana");
  });
  it("shows empty text and offers creation", async () => {
    const onCreate = vi.fn();
    render(<Combobox options={opts} creatable onCreate={onCreate} />);
    await userEvent.type(screen.getByRole("combobox"), "Kiwi");
    await userEvent.click(screen.getByText(/Create/));
    expect(onCreate).toHaveBeenCalledWith("Kiwi");
  });
  it("accepts ghost text with Tab", async () => {
    render(<Combobox options={opts} ghost />);
    const input = screen.getByRole("combobox");
    await userEvent.type(input, "ca");
    await userEvent.tab();
    expect(input).toHaveValue("Carrot");
  });
  it("lists recents first when empty", async () => {
    render(<Combobox options={opts} recent={["c"]} />);
    await userEvent.click(screen.getByRole("combobox"));
    expect(screen.getAllByRole("option")).toHaveLength(1);
    expect(screen.getByText("Recent")).toBeInTheDocument();
  });
});

describe("MultiCombobox", () => {
  it("toggles options and removes last on Backspace", async () => {
    const onValueChange = vi.fn();
    render(<MultiCombobox options={opts} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("combobox"));
    await userEvent.click(screen.getByText("Apple"));
    expect(onValueChange).toHaveBeenLastCalledWith(["a"]);
    await userEvent.click(screen.getByText("Banana"));
    expect(onValueChange).toHaveBeenLastCalledWith(["a", "b"]);
    await userEvent.keyboard("{Backspace}");
    expect(onValueChange).toHaveBeenLastCalledWith(["a"]);
  });
});

describe("ChipInput", () => {
  it("adds on comma and flags invalid chips", async () => {
    render(<ChipInput validate={(c) => c.includes("@")} />);
    const input = screen.getByRole("textbox");
    await userEvent.type(input, "a@b.co,nope,");
    expect(screen.getByText("a@b.co")).toBeInTheDocument();
    expect(screen.getByText(/1 valid, 1 to fix/)).toBeInTheDocument();
    await userEvent.click(screen.getByLabelText("Remove nope"));
    expect(screen.queryByText("nope")).toBeNull();
  });
});

describe("SmartDateInput", () => {
  it("parses phrases", () => {
    const now = new Date(2026, 10, 25, 9); // Wed
    expect(parseDateQuery("tom", now)[0].label).toBe("Tomorrow");
    expect(parseDateQuery("in 3 days", now)[0].date.getDate()).toBe(28);
    expect(parseDateQuery("fri", now)[0].date.getDate()).toBe(27);
    expect(parseDateQuery("next fri", now)[0].date.getDate()).toBe(4);
  });
  it("picks a suggestion", async () => {
    const onValueChange = vi.fn();
    render(<SmartDateInput onValueChange={onValueChange} />);
    await userEvent.type(screen.getByRole("combobox"), "tod");
    await userEvent.keyboard("{Enter}");
    expect(onValueChange).toHaveBeenCalled();
  });
});

describe("MentionTextarea", () => {
  it("completes a mention", async () => {
    function T() {
      const [v, setV] = useState("");
      return <MentionTextarea options={["priya", "pavan", "sam"]} value={v} onValueChange={setV} />;
    }
    render(<T />);
    const ta = screen.getByRole("combobox");
    await userEvent.type(ta, "hi @p");
    expect(screen.getAllByRole("option")).toHaveLength(2);
    await userEvent.keyboard("{Enter}");
    expect(ta).toHaveValue("hi @priya ");
    await waitFor(() => expect(screen.queryAllByRole("option")).toHaveLength(0));
  });
});
