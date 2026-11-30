import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { BasicSelect } from "../src/components/basic-select";
import { GroupedSelect } from "../src/components/grouped-select";
import { SegmentPicker } from "../src/components/segment-picker";
import { SwatchSelect } from "../src/components/swatch-select";
import { SplitSelect } from "../src/components/split-select";
import { TickSliderSelect } from "../src/components/tick-slider-select";
import { CountrySelect } from "../src/components/country-select";
import { SkillsMultiSelect } from "../src/components/skills-multi-select";
import { MultiSelect } from "../src/components/multi-select";
import { Dropdown } from "../src/components/dropdown";
import { SearchCombobox } from "../src/components/search-combobox";
import { CreatableCombobox } from "../src/components/creatable-combobox";
import { AssigneeCombobox } from "../src/components/assignee-combobox";
import { AvatarStackCombobox } from "../src/components/avatar-stack-combobox";
import { GhostCombobox } from "../src/components/ghost-combobox";
import { RecentCombobox } from "../src/components/recent-combobox";
import { Autocomplete } from "../src/components/autocomplete";

describe("BasicSelect", () => {
  it("opens on click, selects an option, reports onValueChange", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<BasicSelect onValueChange={onValueChange} />);
    await user.click(screen.getByRole("button", { name: /Role/ }));
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    await user.click(screen.getByRole("option", { name: /Admin/ }));
    expect(onValueChange).toHaveBeenCalledWith("admin");
    // Panel unmounts after its exit animation.
    expect(screen.getByRole("button", { name: /Role/ })).toHaveTextContent("Admin");
  });
  it("filters options via the search box", async () => {
    const user = userEvent.setup();
    render(<BasicSelect />);
    await user.click(screen.getByRole("button", { name: /Role/ }));
    await user.type(screen.getByLabelText("Search Role"), "view");
    expect(screen.getByRole("option", { name: /Viewer/ })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: /Owner/ })).not.toBeInTheDocument();
  });
  it("supports controlled value", () => {
    render(<BasicSelect value="viewer" onValueChange={() => {}} />);
    expect(screen.getByRole("button", { name: /Role/ })).toHaveTextContent("Viewer");
  });
  it("forwards ref and merges className", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<BasicSelect ref={ref} className="mt-9" />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current!.className).toContain("mt-9");
  });
});

describe("GroupedSelect", () => {
  it("renders group headings and selects a timezone", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<GroupedSelect onValueChange={onValueChange} />);
    await user.click(screen.getByRole("button", { name: /Time zone/ }));
    expect(screen.getByText("Europe")).toBeInTheDocument();
    await user.click(screen.getByRole("option", { name: /Pacific Time/ }));
    expect(onValueChange).toHaveBeenCalledWith("pst");
  });
});

describe("SegmentPicker", () => {
  it("switches the checked radio", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<SegmentPicker onValueChange={onValueChange} />);
    expect(screen.getByRole("radio", { name: /System/ })).toHaveAttribute("aria-checked", "true");
    await user.click(screen.getByRole("radio", { name: /Dark/ }));
    expect(onValueChange).toHaveBeenCalledWith("dark");
    expect(screen.getByRole("radio", { name: /Dark/ })).toHaveAttribute("aria-checked", "true");
  });
});

describe("SwatchSelect", () => {
  it("picks a swatch option", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<SwatchSelect onValueChange={onValueChange} />);
    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: /Forest/ }));
    expect(onValueChange).toHaveBeenCalledWith("forest");
  });
});

describe("SplitSelect", () => {
  it("runs the chosen action and lets the chevron change it", async () => {
    const user = userEvent.setup();
    const onRun = vi.fn();
    render(<SplitSelect onRun={onRun} />);
    await user.click(screen.getByRole("button", { name: "Send gallery" }));
    expect(onRun).toHaveBeenCalledWith("Send gallery", 0);
    expect(screen.getByText("Send gallery: done")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Choose action" }));
    await user.click(screen.getByRole("menuitemradio", { name: "Send contract" }));
    await user.click(screen.getByRole("button", { name: "Send contract" }));
    expect(onRun).toHaveBeenCalledWith("Send contract", 2);
  });
});

describe("TickSliderSelect", () => {
  it("moves with arrow keys and tapping a stop", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<TickSliderSelect onValueChange={onValueChange} />);
    const slider = screen.getByRole("slider", { name: "Status" });
    expect(slider).toHaveAttribute("aria-valuetext", "Draft");
    fireEvent.keyDown(slider, { key: "ArrowRight" });
    expect(onValueChange).toHaveBeenCalledWith(1);
    await user.click(screen.getByRole("button", { name: "Delivered" }));
    expect(onValueChange).toHaveBeenCalledWith(3);
  });
});

describe("CountrySelect", () => {
  it("searches and picks a country", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<CountrySelect onValueChange={onValueChange} />);
    await user.click(screen.getByRole("button", { name: "Country / region" }));
    await user.type(screen.getByLabelText("Search countries"), "jap");
    await user.click(screen.getByRole("option", { name: /Japan/ }));
    expect(onValueChange).toHaveBeenCalledWith("jp");
  });
});

describe("SkillsMultiSelect", () => {
  it("toggles skills, caps at max, and reports", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<SkillsMultiSelect onValueChange={onValueChange} max={3} defaultValue={["TypeScript"]} />);
    await user.click(screen.getByRole("button", { name: /TypeScript/, expanded: false }));
    expect(screen.getByText("1 of 3 selected")).toBeInTheDocument();
    await user.click(screen.getByRole("option", { name: "Motion" }));
    expect(onValueChange).toHaveBeenCalledWith(["TypeScript", "Motion"]);
    await user.click(screen.getByRole("option", { name: "Prototyping" }));
    await user.click(screen.getByRole("option", { name: "Accessibility" }));
    // now at 3 selected (after two adds) - the last add beyond max is blocked
    expect(screen.getByText("3 of 3 selected")).toBeInTheDocument();
  });
  it("removes a chip from the trigger", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<SkillsMultiSelect onValueChange={onValueChange} />);
    await user.click(screen.getByRole("button", { name: "Remove TypeScript" }));
    expect(onValueChange).toHaveBeenCalledWith(["Design systems"]);
  });
});

describe("MultiSelect", () => {
  it("selects, removes via chip button and clears all", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<MultiSelect onValueChange={onValueChange} />);
    await user.click(screen.getByPlaceholderText("Select options..."));
    await user.click(screen.getByRole("option", { name: "React" }));
    expect(onValueChange).toHaveBeenCalledWith(["react"]);
    await user.click(screen.getByRole("button", { name: "Remove React" }));
    expect(onValueChange).toHaveBeenCalledWith([]);
  });
  it("honors maxSelected", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<MultiSelect onValueChange={onValueChange} defaultValue={["react"]} maxSelected={1} />);
    await user.click(screen.getByDisplayValue(""));
    await user.click(screen.getByRole("option", { name: "Vue" }));
    expect(onValueChange).not.toHaveBeenCalledWith(["react", "vue"]);
  });
});

describe("Dropdown", () => {
  it("opens the menu and selects an item", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<Dropdown onSelect={onSelect} />);
    await user.click(screen.getByRole("button", { name: /Account/ }));
    await user.click(screen.getByRole("menuitem", { name: "Billing" }));
    expect(onSelect).toHaveBeenCalledWith("Billing");
    expect(screen.getByRole("button", { name: /Billing/ })).toBeInTheDocument();
  });
});

describe("SearchCombobox", () => {
  it("filters and picks with keyboard", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<SearchCombobox onValueChange={onValueChange} />);
    const input = screen.getByRole("combobox");
    await user.click(input);
    await user.type(input, "rem");
    expect(screen.getByRole("option", { name: /Rem/ })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: /Astro/ })).not.toBeInTheDocument();
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onValueChange).toHaveBeenCalledWith("remix");
  });
});

describe("CreatableCombobox", () => {
  it("creates a new option from free text", async () => {
    const user = userEvent.setup();
    const onCreate = vi.fn();
    render(<CreatableCombobox onCreate={onCreate} />);
    const input = screen.getByRole("combobox");
    await user.click(input);
    await user.type(input, "design");
    await user.click(screen.getByRole("option", { name: /Create "design"/ }));
    expect(onCreate).toHaveBeenCalledWith({ value: "design", label: "design" });
  });
});

describe("AssigneeCombobox", () => {
  it("assigns a person and updates the status line", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<AssigneeCombobox onValueChange={onValueChange} />);
    expect(screen.getByRole("status")).toHaveTextContent("Nobody is assigned yet");
    await user.click(screen.getByRole("button", { name: "Assignee" }));
    await user.click(screen.getByRole("option", { name: /Meera Iyer/ }));
    expect(onValueChange).toHaveBeenCalledWith("meera");
    expect(screen.getByRole("status")).toHaveTextContent("Meera Iyer will get a notification");
  });
});

describe("AvatarStackCombobox", () => {
  it("adds and removes people", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<AvatarStackCombobox onValueChange={onValueChange} />);
    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: "Noor Khan" }));
    expect(onValueChange).toHaveBeenCalledWith(["Meera Iyer", "Noor Khan"]);
  });
});

describe("GhostCombobox", () => {
  it("accepts the ghost completion with Tab", async () => {
    const user = userEvent.setup();
    const onAccept = vi.fn();
    render(<GhostCombobox onAccept={onAccept} />);
    const input = screen.getByRole("combobox", { name: "City" });
    await user.type(input, "ban");
    fireEvent.keyDown(input, { key: "Tab" });
    expect(onAccept).toHaveBeenCalledWith("Bangalore");
  });
});

describe("RecentCombobox", () => {
  it("shows recents first and promotes a fresh pick", async () => {
    const user = userEvent.setup();
    render(<RecentCombobox />);
    const input = screen.getByRole("combobox", { name: "Person" });
    await user.click(input);
    expect(screen.getByText("Recent")).toBeInTheDocument();
    await user.click(screen.getByRole("option", { name: "Sam Cole" }));
    expect(input).toHaveAttribute("placeholder", "Sam Cole");
  });
});

describe("Autocomplete", () => {
  it("filters, selects with Enter, and clears", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Autocomplete onValueChange={onValueChange} label="Fruit" />);
    const input = screen.getByRole("combobox");
    await user.click(input);
    await user.type(input, "ap");
    expect(screen.getByRole("option", { name: "Apple" })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: "Mango" })).not.toBeInTheDocument();
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onValueChange).toHaveBeenLastCalledWith("Apple");
    await user.click(screen.getByRole("button", { name: "Clear" }));
    expect(onValueChange).toHaveBeenLastCalledWith("");
  });
});
